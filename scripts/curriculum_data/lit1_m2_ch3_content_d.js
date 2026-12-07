// Course 1 (lit1) — Module 2 Chapter 3 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry this chapter, and both are diagnosis tools you will use for years. The first — the desk and the cabinet — is the cure for the most expensive vocabulary confusion in computing; keep it beside you whenever you read specifications or talk to shops. The second — the crowded desk — shows what slow actually is, with the juggling mechanism drawn honestly and both remedies named underneath.",
    figures: [
      { number: "Figure 2.5", ref: "Lesson 1", note: "Two kinds of keeping: memory (RAM) the desk — work in progress, fast, temporary, a handful of GB — and storage the cabinet — files, slower, permanent, hundreds of GB to TB; with the save and open arrows walking between them." },
      { number: "Figure 2.6", ref: "Lesson 2", note: "The crowded desk: the same demand (fifty tabs, about 5,000 MB) overflows a 4 GB desk (1,000 MB over — juggling begins) while an 8 GB desk holds it with 3,000 MB to spare; juggling is work about work, and the fix is free, the upgrade cheap." },
    ],
    tables: [
      "One table supports this chapter: the desk-budget worksheet in Guided practice, where you tally your own typical working day's demands against your machine's stated desk size. It is Lesson 2's arithmetic performed on your life — and its verdict (fits comfortably, juggling at the margins, or overflowing) is a sentence you can act on the same evening.",
    ],
  },

  practical: [
    "Reading specification sheets: the memory line is now a desk size with a tier attached — 4 GB light, 8 GB busy, 16 GB heavy — and you can match it to your honest working life instead of the shop's fear or the forum's pride.",
    "Diagnosing the family machine: slow switching means juggling (the desk); slow mornings that clear mean the drive's walks; the pattern names the limit, and the limit names the remedy. Half of household computer frustration ends with this one habit.",
    "The free remedy, tonight: close what you are not using, restart when heavy, and feel the difference — the cheapest speed upgrade in computing is the one you already own. Teaching it to a relative doubles its value.",
    "The wise upgrade: for an older desktop with an openable wall, memory (and usually the drive first) is the classic second-life purchase — a fraction of a new machine's cost, aimed directly at the named limit. The work question, as always, decides whether the tier above is worth buying.",
    "Watching your own desk: your device's settings show memory usage live. One glance during a heavy day converts this entire chapter from knowledge into observation — the filling and emptying desk, visible, with your day's programs as the tenants.",
  ],

  mistakes: [
    { mistake: "Calling storage memory and memory storage.", why: "Both are measured in GB, the words sound interchangeable, and shops use them loosely — so beginners buy storage to fix juggling and memory to fix full drives, paying twice to solve the wrong problem each time.", fix: "Install the two pictures with their two arrows: the desk (RAM — work in progress, temporary, a handful of GB) and the cabinet (storage — files, permanent, hundreds of GB), with save and open walking between them. Then use the twitch test: any sentence that says memory for files or storage for work-in-progress should make you point at the wrong picture and feel it. The reflex is the cure." },
    { mistake: "Treating slowness as a property of the machine rather than a state of the desk.", why: "Juggling is invisible — the user sees only its symptom, slowness — so the machine gets blamed as old or broken, and the remedy sought is a whole new machine.", fix: "Ask the state question before the machine question: is it slow all day or in patterns? Slow when switching between open programs, after many things are open, or when heavy work joins — that is a desk state, and the free remedy (close, restart) tests it in one minute. Only slowness that survives a clean desk points elsewhere (the drive, the clerk)." },
    { mistake: "Buying memory to speed up single tasks.", why: "The upgrade culture says more RAM means faster, so buyers expect a snappier single program. But a single task on an uncrowded desk was already running at desk speed; extra surface adds nothing to it.", fix: "Match the remedy to the mechanism: more desk helps many-things-at-once lives (juggling subsides) and heavy-working-set programs; it does nothing for one light program's speed — that is rhythm and generation (Chapter 2), or the drive's walks (Chapter 4). Ask first: does my slowness appear when many things are open, or even on a clean desk?" },
    { mistake: "Maxing memory on a machine with a slow drive — or the reverse.", why: "Helpers are sold separately, so buyers upgrade one and expect the whole story to change. But felt speed is desk-plus-cabinet-plus-clerk together: a broad desk beside a spinning drive still joggles through slow walks; a fast drive feeding a tiny desk still overflows.", fix: "Diagnose the limit before buying any part: the symptom pattern (switching vs launching vs always) names the straining helper, and the purchase follows the name. On old machines the honest analysis often finds the drive first and the desk second — the worked example's order, reached by evidence, not by habit." },
    { mistake: "Believing a restart is a waste of time.", why: "Restarts take a minute and feel like admitting defeat, so users endure hours of juggling rather than pay it — and then conclude the machine is dying.", fix: "Know what a restart actually is: the desk wiped clean at once, every stretch released, the juggling stopped before it begins again — the manager's reset button, free, every time. The minute you spend is the cheapest performance purchase in computing; the habit is to pay it at the first sign of heavy, not after an evening of suffering." },
  ],

  guided: [
    {
      title: "Activity 1 — Your desk-budget worksheet (15 minutes)",
      text: "Find your machine's memory size (Settings, then About or System), then list your typical working day's open programs with honest demand estimates from this chapter's figures. Sum them, compare with the desk, and write your verdict. Row one is a completed pattern.",
      tableNote: "Table 1 — My day on my desk",
      headers: ["Open program (typical day)", "Honest estimate (MB)", "Notes"],
      widths: [40, 24, 36],
      rows: [
        ["Browser with 12 tabs", "about 1,200", "12 x ~100 MB"],
        ["(your own program)", "(fill in)", "(fill in)"],
        ["(your own program)", "(fill in)", "(fill in)"],
        ["(your own program)", "(fill in)", "(fill in)"],
        ["TOTAL DEMAND / DESK SIZE", "(sum) vs (your GB x 1000)", "fits / at the margins / overflows"],
      ],
      tableAfter: "Read your verdict as a sentence: my day demands about N MB against an M MB desk, so it fits with room / juggles at the margins / overflows. Then the action: the verdict names it — close, restart, tier up when buying next, or (on an older desktop) the cheap remedy. Estimates are estimates; one glance at the live memory indicator confirms or corrects them.",
    },
    {
      title: "Activity 2 — Watch your own desk breathe (5 minutes)",
      text: "Open your device's settings to the memory or system page, then open and close three programs while watching the usage figure: see each launch take its stretch of desk, and each close release it. You are watching property four (shared) and the free remedy working, live. If your machine has an indicator for storage too, notice it does not move at all during this dance — the two kinds of keeping, separated by observation.",
    },
    {
      title: "Activity 3 — The free-remedy experiment (one evening)",
      text: "At your next heavy-feeling moment, do not endure it and do not restart yet: first close every program and tab you are not genuinely using, and note how the machine responds over the next minute. Then, on a later occasion, restart instead, and compare. You now have experimental evidence of both remedies on your own machine — and evidence, once experienced, is what turns a chapter into a habit.",
    },
  ],
};
