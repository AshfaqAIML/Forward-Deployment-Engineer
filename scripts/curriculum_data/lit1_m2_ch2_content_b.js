// Course 1 (lit1) — Module 2 Chapter 2 content, part B: Lesson 2 (speed,
// cycles, GHz) + terminology. Lesson 3 and worked examples in file C.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Speed: what the GHz number honestly says",
      paras: [
        "Every processor box, every advertisement, every specification sheet shouts one number: the speed in GHz. This lesson teaches you to read it honestly — what it measures, what it predicts, and the three things it does not tell you. After this lesson, the number will inform you instead of intimidating you.",
      ],
      concepts: [
        {
          term: "Hertz — the rhythm word",
          what: "One hertz (Hz) means one cycle per second. The processor's speed in GHz (gigahertz) states how many billions of cycles it attempts each second: 2.5 GHz means two and a half billion.",
          why: "The word looks technical and blocks beginners at the door. But you already own the idea: a heartbeat is a rhythm, and hertz just counts rhythms per second. The processor's speed figure is its heartbeat rate.",
          how: "Module 1 Chapter 3 walked this ground and the numbers still hold: at 2.5 GHz, the processor attempts 2,500,000,000 cycles every second — and in one minute, 150 billion. To feel the scale, the Module 1 calculation is worth repeating to yourself: a human counting one number per second would need about 31.7 years to count one billion. The machine attempts that many cycles between two of your heartbeats.",
          where: "Every processor specification; every phone advert; every games console comparison video.",
          connects: "The cycles being counted are the instruction cycle's laps — fetch, decode, execute — from Module 1 Chapter 3. One term in, and the number already has a story attached.",
        },
        {
          term: "What a cycle honestly contains",
          what: "A cycle is one beat of the processor's internal rhythm — one opportunity to advance its work. Some instructions finish in one beat; many need several; modern processors also begin several things at once in a single beat.",
          why: "This is the honesty at the centre of the chapter. If one cycle always equalled one finished task, comparing processors would be arithmetic. Because the relationship is looser — a task may take three beats, or half a beat — the GHz number becomes a rhythm measure, not a work measure.",
          how: "Return to the worker: the beat is his metronome. Most sheets take a few beats to read and act on; some simple ones take one; and an experienced worker learns to overlap — starting the next sheet's reading while finishing the current one's action, which is what modern processor designs genuinely do. So two workers with the same metronome speed can finish different amounts of work per hour, because efficiency of movement differs. The consequence for you, standing in a shop: GHz tells you the rhythm; it does not tell you the output per beat.",
          where: "The reason a newer 2 GHz processor can honestly outperform an older 3 GHz one — same beats, more done per beat.",
          connects: "This is Module 1's estimate discipline in shop clothing: the label number is real, but the honest sentence about performance always carries a because — and the because lives in design, generation, and the helpers, not in the rhythm alone.",
        },
        {
          term: "What GHz does not tell you — the three blind spots",
          what: "The GHz figure is silent about three things that shape daily experience: how much work finishes per beat (design and generation), how many workers there are (cores — Lesson 3), and whether the helpers can keep up (memory size, drive speed).",
          why: "Most bad computer purchases trace to one move: treating GHz as a single score for the whole machine. The blind spots are where the real differences between machines live.",
          how: "Walk the three blind spots. First, generation: processors improve year by year in how much they finish per beat, so an older machine with a higher number can be the slower machine — this is why the comparison that matters is same-generation comparisons. Second, cores: the number of workers (next lesson) changes how many tasks finish together; a 2.5 GHz four-worker chip usually serves daily life better than a 3.5 GHz one-worker chip. Third, the helpers: a fast clerk at a tiny desk beside a slow cabinet delivers a slow machine — Module 1 Chapter 4's limits, deciding the outcome despite the label.",
          where: "The advert that quotes only GHz; the relative whose new machine feels slower than their old one; the specification sheet whose other lines matter more than its first.",
          connects: "The three blind spots are this module's next four chapters in disguise: cores (Lesson 3), the desk (Chapter 3), the cabinet (Chapter 4), and the corridors (Chapter 6). The GHz number is only the first line of a sentence the whole module teaches you to read.",
        },
        {
          term: "Turbo — the sprint, not the lie",
          what: "Many modern processors can raise their own rhythm for short periods when work is heavy and temperature allows — a feature marketed with words like turbo or boost. The raised speed is real, and it is temporary.",
          why: "Beginners read two numbers on one box (2.0 GHz, boost to 3.8 GHz) and suspect trickery. It is not trickery; it is the cooler's budget being spent wisely — and knowing that converts suspicion into understanding.",
          how: "The worker's metaphor completes the biography: the metronome's standard rate is the sustainable all-day pace, set so the chip never overheats in normal conditions. When a heavy task arrives and the cooler has headroom — the chip is cool enough — the metronome quickens until the heat builds, then settles back. So the honest reading of a boost number is: the sprint speed, available in bursts, temperature permitting. For your buying decisions, the standard rate is the promise; the boost is a bonus.",
          where: "Laptops under heavy loads — the fan rising as the chip sprints, then quieting as it settles; phones during game loading; the two-number specification lines of nearly every modern processor.",
          connects: "Turbo is the cooler (Lesson 1) and the rhythm (this lesson) meeting in one honest mechanism: heat budget spent, performance borrowed, balance restored. It is also why the fan you learned to hear in Chapter 1 is worth listening for — it is the sound of the sprint happening.",
        },
      ],
      exercise: {
        title: "Exercise — Read the label honestly",
        task: "Translate these three specification lines into honest plain-English sentences: (1) Processor 2.5 GHz; (2) Processor 2.0 GHz, up to 3.8 GHz with boost; (3) Processor 3.5 GHz, single core. Each translation should say what the number measures and name at least one thing it does not tell you.",
        hint: "Every translation has the same skeleton: this number is the rhythm (billions of beats per second); it does not tell me [work per beat / workers / helpers]. Line 3's single core is a workers clue; line 2's two numbers are the pace and the sprint.",
        solution: [
          "Line 1: The processor's rhythm is two and a half billion beats per second. It does not tell me how much work finishes per beat, how many workers there are, or whether the desk and cabinet can keep up — so it is a rhythm fact, not a performance verdict.",
          "Line 2: The sustainable rhythm is two billion beats per second, with a sprint mode up to 3.8 billion available in bursts when the chip is cool enough. The sprint is real but temporary; for all-day work, the first number is the promise and the second is a bonus.",
          "Line 3: A fast rhythm — three and a half billion beats — but one worker only. For one heavy task that is fine; for many tasks at once (many browser tabs, a call plus a document), a slower multi-worker chip would usually serve better. The number does not tell me the workers, and the workers are half the story.",
          "Check yourself: each translation contains a rhythm statement and a does-not-tell statement. If your versions only translate the numbers into words without the honesty clauses, the exercise's point has been missed — re-read the three blind spots and try again.",
        ],
      },
    },
  ],

  terminology: [
    ["CPU (Central Processing Unit)", "the processor — the chip that runs the instructions; the worker, the clerk, the part called the brain"],
    ["chip", "a small plaque of material holding microscopic electronic parts — the CPU is one chip among many in a machine"],
    ["socket", "the CPU's seat on the motherboard, with a locking mechanism, designed so the chip can be fitted firmly and replaced when needed"],
    ["cooler", "the metal block, fins, and fan that press onto the CPU and carry its heat away — the hat that permits full speed"],
    ["core", "one independent worker inside the processor; a four-core CPU has four instruction-following workers on one chip"],
    ["hertz (Hz)", "cycles per second — the rhythm word; the processor's speed figure counts its beats"],
    ["gigahertz (GHz)", "billions of cycles per second: 2.5 GHz means two and a half billion beats every second"],
    ["cycle", "one beat of the processor's rhythm — one opportunity to advance work; tasks may take one beat, several, or share beats"],
    ["boost (turbo)", "a temporary rise in the processor's rhythm during heavy work, when temperature allows — the sprint pace"],
    ["generation", "the yearly design family of a processor line; newer generations finish more work per beat than older ones"],
  ],
};
