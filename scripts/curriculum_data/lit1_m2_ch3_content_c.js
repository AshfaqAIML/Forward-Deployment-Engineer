// Course 1 (lit1) — Module 2 Chapter 3 content, part C: Lesson 3 (how
// much memory a life needs) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — How much desk does a life need?",
      paras: [
        "The mechanics are yours; now the judgement. This lesson turns the desk's numbers into buying sense and living habits — because the question every learner actually carries into this chapter is not what RAM is, but how much of it their life requires, and what to do when there is not enough.",
      ],
      concepts: [
        {
          term: "The three honest tiers — light, busy, heavy",
          what: "Memory needs sort honestly into three tiers: light lives (browsing, messages, streaming) sit comfortably at 4 GB; busy lives (many tabs, calls, documents, family sharing) want 8 GB; heavy open lives (editing, big spreadsheets, development) want 16 GB or more.",
          why: "Shops sell fear of too little; forums sell pride in too much. The tiers are the defence against both: honest matching of desk size to working life, with reasons attached.",
          how: "Walk the tiers with the arithmetic you now own. Light: a browser session, a messaging app, and a stream sum to well under 4,000 MB — a 4 GB desk holds the day with room, and the memory line on the sheet is not where a light life's money should go. Busy: the fifty-tab figure from Lesson 2's figure is the emblem — around 5,000 MB before a single heavy program opens — so 8 GB is the comfortable floor for the modern many-things-at-once life. Heavy: a film editor or a large spreadsheet working set adds several thousand megabytes to everything else; 16 GB means the desk stops being the conversation. Two honest footnotes: programs' demands grow with versions (a comfortable machine in year one may juggle in year five), and buying one tier of headroom above your honest need is the cheapest future-proofing in computing.",
          where: "Every purchase decision; every hand-me-down decision (the old 4 GB laptop is a light-life machine now); every family argument about whose turn it is to close their tabs.",
          connects: "This is Chapter 2's choosing skill, applied to the second number on the sheet. The work question comes first, then the tier — and the helpers follow: the desk is never judged alone, as the next idea admits.",
        },
        {
          term: "The desk is never alone — memory, drive, processor together",
          what: "A machine's felt speed is the story of the desk, the cabinet, and the clerk together: a broad desk beside a slow drive still juggles slowly; a fast clerk at a narrow desk still waits.",
          why: "Beginners upgrade one part and feel betrayed when the machine stays slow, because the bottleneck moved — or never was where they guessed. The three-helpers frame prevents the wasted purchase.",
          how: "Use the diagnosis habit the module has been building: name the symptom, then the limit. Switching between open programs is slow to return — juggling: the desk. Everything opens slowly, even the first program of the day — the drive's walks: the cabinet. The machine is busy but nothing feels disk-bound or desk-bound — the work per beat: the clerk and its generation. The classic older-machine pairing, worked example 3's subject: a small desk and a spinning drive together — where the honest analysis often finds that one upgrade fixes the felt problem and the other fixes the measured one, and the budget decides the order.",
          where: "The five-year-old laptop question (upgrade or replace?); the new machine that still feels slow (helpers, not numbers); the family desktop that calms after a restart (desk) but takes a minute to boot (drive).",
          connects: "This idea is the module's spine showing through: Chapter 1's map, Chapter 2's clerk, this chapter's desk, Chapter 4's cabinet. Felt speed is always a story told by all of them — and the listener who knows the cast is never lost.",
        },
        {
          term: "Living well with the desk you have",
          what: "Desk habits keep any machine calm: close what you are not using, restart when things feel heavy, save work early and often (the desk is temporary), and read the machine's own memory indicator when curious.",
          why: "The free remedy is genuinely free and genuinely effective, yet it is underused because slowness feels like a property of machines rather than a state of desks. Habits move it back where it belongs: a state, and a manageable one.",
          how: "The four habits, each with its reason attached from this chapter's lessons. Close what you do not use — the desk is shared and finite (property four). Restart when heavy — the desk wipes clean at once, the juggling stops. Save early and often — the desk clears at power-off, and the walk to the cabinet is what makes work safe (property three plus the save arrow of Figure 2.5). And when curious, open your device's settings and watch the memory indicator: most systems show usage live, and seeing your own day appear as a filling and emptying desk converts the whole chapter from knowledge into observation.",
          where: "The end of every long working day; the start of every heavy session; the moment a machine begins to feel strange and you want to know why before acting.",
          connects: "These habits are Module 1's safety list grown into performance habits — save early was already there; close-and-restart joins it now. Together with the tiers and the three-helpers frame, they complete the desk's biography — and hand the module to Chapter 4's cabinet, the helper whose speed decides how the juggling itself feels.",
        },
      ],
      exercise: {
        title: "Exercise — Prescribe for three machines",
        task: "For each machine and life, say whether the desk is the problem, and prescribe the free remedy, the cheap remedy, or neither: (1) A 4 GB laptop used by a student for one document, one browser with ten tabs, and music — the machine is slow mostly when switching back to the browser after a break. (2) An 8 GB family desktop, used all day by everyone, that is slow every morning for the first ten minutes and fine afterwards. (3) A 16 GB machine used for film editing that has begun to stutter during playback, though the editor worked fine on this machine last year.",
        hint: "For each, estimate the desk's demand honestly, and ask whether the symptom pattern (slow switching, slow mornings, slow during playback) points at juggling, at boots-and-launches, or at something else entirely.",
        solution: [
          "1 — The demand (a document, ten tabs, music — call it 1,500 to 2,500 MB) should fit 4,000 MB, but slow switching-back is the signature of juggling at the margins. Free remedy first: close the music and half the tabs during writing sessions; if the pattern persists across honest use, this is the classic cheap-remedy case — a small memory stick purchase steadies a student machine for years.",
          "2 — Slow mornings that clear are rarely the desk: the day's first hour is boots and launches — walks from the drive — and the pattern (fine afterwards, when the day's work sits warm on the desk) points at the cabinet's speed, not the desk's size. Neither desk remedy is the primary answer; the machine wants the Chapter 4 upgrade (a faster drive), and the morning habit of starting the machine before the coffee shortens the wait for free.",
          "3 — A 16 GB desk that begins stuttering on work it once handled is not a desk that shrank — the demand grew (bigger project files, newer editor versions — the honest footnote from Lesson 3), or another resident has moved in (background updates, an antivirus scan). Free remedy: close everything else during editing and check what else runs; if the stutter persists on a clean machine, the desk may genuinely now be too small for the grown work — the cheap remedy applies, and the tier advice (one tier of headroom) explains why it was fine last year.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Does her day fit on the desk?",
      setup: "A teacher's working day on an 8 GB laptop: a browser with about thirty tabs of preparation sites (roughly 100 MB each), a video call platform (about 500 MB), a documents app (about 500 MB), and a music stream (about 300 MB). Does her day fit, and with how much room?",
      steps: [
        "State the desk: 8 GB means about 8,000 MB of surface.",
        "Sum the demands honestly: thirty tabs at about 100 MB each is 30 x 100 = 3,000 MB; the call platform 500 MB; the documents app 500 MB; the stream 300 MB. Total: 3,000 + 500 + 500 + 300 = 4,300 MB.",
        "Compare: 4,300 MB against 8,000 MB — the day fits, with about 3,700 MB of room. No juggling expected during normal work.",
        "Test the honest edge: the worst teaching day adds a heavy tab burst (another fifteen tabs, about 1,500 MB) — the sum becomes 5,800 MB, still fitting with about 2,200 MB to spare. The desk is right for the life, with the one-tier headroom the tiers advice recommends.",
        "Say the conclusion with its caveat: the day fits comfortably on 8 GB, by arithmetic on labelled estimates — tab sizes vary, and watching the live memory indicator during one real working day is the confirmation that costs nothing.",
      ],
    },
    {
      title: "Worked example 2 — What closing programs actually buys",
      setup: "A family machine with 4 GB of memory is juggling badly. The household habit keeps open: a browser with forty tabs, a messaging app, a photo viewer, and two games left paused. Estimate what the free remedy recovers, and what it changes about the machine's behaviour.",
      steps: [
        "Estimate the residents: forty tabs at about 100 MB each is 4,000 MB — the entire desk — before the messaging app (a few hundred), the photo viewer (a few hundred), and two paused games (hundreds to thousands each). The demand is far beyond 4,000 MB, so the manager juggles continuously, and the slowness the family feels is the walking.",
        "Apply the free remedy with arithmetic: closing the two paused games (say 2,000 MB together) and half the browser (about 2,000 MB) releases about 4,000 MB of desk — roughly doubling the effective surface for what remains.",
        "Predict the behaviour change: juggling subsides sharply because the remaining work (about 2,000 to 2,500 MB) fits with room; switching becomes instant; the fan quietens as the churn drops. The machine will feel years younger — for free, tonight.",
        "State what the remedy does not change: the habit itself. If tomorrow's session reopens everything, the juggling returns with it. The free remedy buys calm per session; only the cheap remedy (a broader desk) or changed habits buy calm permanently.",
        "The lasting sentence: closing programs is not tidiness — it is arithmetic. Four thousand megabytes of desk is four thousand megabytes, whatever occupies them.",
      ],
    },
    {
      title: "Worked example 3 — More memory or a faster processor?",
      setup: "A relative has a modest budget and a five-year-old desktop that feels slow. A shop suggests a processor upgrade. You look first at the machine: 4 GB of memory, an old spinning drive, and a processor that was mid-range when new. What do you advise?",
      steps: [
        "Refuse to shop before diagnosing — the module's standing rule. The felt slowness needs a named limit: desk (memory), cabinet (drive), or clerk (processor).",
        "Read the evidence: 4 GB is a small desk for today's programs, so some juggling is certain; an old spinning drive makes every launch and every juggle-walk slow — this is Chapter 4's subject arriving on cue; a mid-range processor from five years ago is usually the least of the three problems, because ordinary household work rarely saturates it.",
        "Bring the value comparison: a processor upgrade on an old machine is poor value — new chips want new motherboards, and the cost approaches a whole new machine. The two helper upgrades (memory to broaden the desk, an SSD to speed the cabinet) are each a fraction of that cost and directly attack the named limits.",
        "Advise with the partnership frame: if the budget covers one, the drive usually comes first on this machine — it shortens every launch, every boot, and every juggling walk at once; memory comes second if juggling persists after. If the budget covers both, the old desktop will feel new for a fraction of a new machine's price — the classic second life of a desktop with an openable wall.",
        "The lasting lesson: the question more memory or a faster processor was the wrong question from the start — the right question was which helper is straining, and the answer on old machines is usually the helpers, not the hero.",
      ],
    },
  ],
};
