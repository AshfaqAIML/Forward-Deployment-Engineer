// Course 1 (lit1) — Module 2 Chapter 2 content, part C: Lesson 3 (cores)
// + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — Cores: the workers inside one worker",
      paras: [
        "For decades, the processor biography ended with speed: one chip, one worker, one rhythm, ever faster. Then the physics of heat made that road harder, and the industry chose a different direction: instead of one ever-faster worker, put several workers on one chip. That decision is the reason every modern specification sheet mentions cores — and it is the final chapter of the biography.",
      ],
      concepts: [
        {
          term: "A core — one worker, defined",
          what: "A core is one complete instruction-following worker inside the processor: one unit that fetches, decodes, and executes. A dual-core CPU has two; a quad-core has four; modern phones and computers commonly have four to sixteen or more.",
          why: "The word core appears on every box and in every advert, and it is the least self-explaining word in the whole specification. Naming it correctly — a worker, not a whole processor — unlocks the entire performance conversation.",
          how: "Update the picture carefully, because the update is easy to get wrong. The CPU remains one chip, one physical part, sitting in one socket, wearing one cooler. Inside that chip live several workers, each running the cycle you know, each with its own small working registers. They share the chip's surroundings: the desk (memory), the cabinet (storage), and the roads out. So the CPU is a team in one body — the metaphor graduates from the clerk to the office: several clerks, one room.",
          where: "Every modern processor: phones, laptops, desktops, consoles, servers. When a specification says octa-core, it says eight workers share that chip.",
          connects: "The instruction cycle (Module 1 Chapter 3) is unchanged — each core runs it independently. What changes is throughput: how many sheets per second the office finishes. That is the next idea.",
        },
        {
          term: "What more cores honestly change — the in-tray picture",
          what: "More workers finish more tasks per second when there are many tasks to do; they do not make any single task faster. One heavy job still runs on one worker; many small jobs spread across the team.",
          why: "This is the most misunderstood fact in consumer computing, and it decides purchases. Buyers pay for eight workers and then run one heavy program, wondering why the machine does not feel four times faster than their old two-worker machine.",
          how: "Picture the in-tray — the queue of tasks the operating system (the manager from Module 1) hands out. With one worker, the queue drains one sheet at a time. With four workers, the manager hands sheets to whichever worker is free, and four finish together — the arithmetic is simple: eight small tasks on four workers finish in two rounds of work rather than eight. But one big sheet — a single enormous calculation, a video export, one game's heavy frame — is one sheet: extra workers wait idle while one works. (The honest footnote: some big tasks can be split into parts by clever software, and modern programs increasingly try; but the everyday truth stands and is the right one to carry into a shop.)",
          where: "A dozen browser tabs, a video call plus a document plus music — many tasks, multi-worker heaven. A single long export, one heavy game — one worker's pace, whichever chip you own.",
          connects: "The manager returns: the operating system decides which worker gets which task, which is Module 1's OS lesson doing the scheduling. And the partnership question returns with it: what work do you actually do? The answer, not the core count, should pick the machine.",
        },
        {
          term: "Choosing a processor — the biography applied",
          what: "Choosing well means matching three numbers to your work: the workers (cores) for how many things you do at once, the rhythm (GHz) for how hard each single thing runs, and the generation for how much each beat accomplishes.",
          why: "Specification sheets sort by one number; life sorts by all three plus the helpers. A buyer who can hold the three-number frame calmly cannot be misled by any advert.",
          how: "Ask the work question first — Module 2 Chapter 1's practical habit. Light lives (browsing, messages, streaming) are served well by modest, modern processors of any core count: one honest modern worker with helpers is enough. Mixed lives (many tabs, calls, documents, the family's everything-at-once) want four to eight workers — the team earns its price in comfort. Heavy single jobs (film editing, big spreadsheets, serious gaming) want the strongest per-beat performance the budget allows, with workers second. And always, before the numbers: the generation — a newer modest chip usually beats an older loud one, because more work per beat compounds across every task.",
          where: "Every purchase for the rest of your life: phones, laptops, desktops, and the day you help someone else choose.",
          connects: "This is the module's partnership frame at full strength: the machine's numbers exist to serve the work, and only you know the work. The next two chapters complete the helpers' side of the frame — the desk (Chapter 3) and the cabinet (Chapter 4) — after which no specification line in any shop will hold a mystery for you.",
        },
      ],
      figure: {
        file: "lit1_m2_ch2_fig2_cores.png",
        caption: "Figure 2.4 — Cores: one worker with one in-tray, or four workers sharing one in-tray.",
        reading: [
          "Reading the picture: the left box (orange) is a single-core processor — one worker, one in-tray (one queue), tasks finishing one by one. The right box (teal) is a four-core processor — four workers, one shared in-tray, tasks finishing four at a time.",
          "The sentence under the boxes is the figure's whole lesson: a single big task still waits for one worker; many small tasks spread across all of them. Look at the right box and imagine the queue holding one enormous sheet — three workers idle, one working. Then imagine it holding eight small sheets — two rounds and the tray is empty.",
          "Use the picture when you next shop or advise: point at your own typical day and say which box it resembles. A day of one big thing? The workers matter less than the rhythm. A day of twenty things at once? The workers are the purchase.",
        ],
      },
      exercise: {
        title: "Exercise — Match machines to lives",
        task: "Three people need machines. Person A writes novels and runs one writing program, all day, every day. Person B runs a busy shop's till with inventory software, a music stream, a messaging app, and a browser of twenty supplier tabs. Person C edits family videos as a serious hobby — one heavy program, hours at a time. Each can buy exactly one of: (1) a modern two-worker chip with a high rhythm; (2) a modern eight-worker chip with a modest rhythm; (3) a newer-generation four-worker chip, mid rhythm. Assign each person a machine and defend each choice in two sentences using the words worker, rhythm, and generation.",
        hint: "Sort each life first: many-things-at-once (workers), one-strong-thing (rhythm and generation), or light-and-steady (any modern choice — then let generation decide). The two sentences per person should name the life's shape, then the number that serves it.",
        solution: [
          "Person A — machine 1 (or any modern choice): a life of one steady program is one sheet at a time; the rhythm serves each sheet, and workers beyond two wait idle. A high-rhythm modern pair is honest value; the defence names the single-sheet life.",
          "Person B — machine 2: twenty tabs, a till, music, and messaging are many small tasks at once — the shared in-tray drains four-at-a-time or better only with workers. An eight-worker team turns a juggling machine into a calm one; modest rhythm is fine because each task is light.",
          "Person C — machine 3: video editing is one heavy program, so per-beat performance matters most — and the newer generation finishes more per beat than either older chip's bigger numbers. Four workers also let the editor export while the person browses; the defence names the single heavy job and lets generation carry it.",
          "Check yourself: every defence uses all three words and names the life's shape (many-things, one-thing, or steady). If you assigned by biggest-number-wins anywhere, re-read the in-tray picture — the exercise is that picture, wearing clothes.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Eight tasks on four workers",
      setup: "An office queue holds eight small tasks. Compare how they finish on a single-worker processor and on a four-worker processor, and state honestly what the comparison does and does not prove.",
      steps: [
        "Name the model: workers finish tasks from a shared queue, one task per worker at a time — the in-tray picture from Figure 2.4. Assume for the example that each task needs the same time.",
        "Single worker: tasks finish one by one — eight rounds of work. Four workers: the manager hands four tasks out at once, then the remaining four — two rounds (8 divided by 4 = 2).",
        "State the speed-up honestly: for these eight equal tasks, the four-worker team finishes in one quarter of the time — four times the throughput. The arithmetic is exact because the example is ideal: equal tasks, perfect sharing.",
        "Now the honesty: this proves throughput for many tasks. It does not prove that any single task runs faster — one task still takes one worker's time on either machine. If the queue had held one enormous task, both machines would finish it at the same single-worker pace.",
        "The lasting sentence: workers scale the many, rhythm scales the one. Carry that sentence into every shop and every advert, and no specification will mislead you again.",
      ],
    },
    {
      title: "Worked example 2 — The new-versus-old trap",
      setup: "A relative offers to sell you their three-year-old gaming laptop with a 3.4 GHz processor, when you are about to buy a new thin laptop with a 2.2 GHz chip of the current generation. Which is faster? Decide honestly.",
      steps: [
        "Refuse the single-number comparison immediately — that refusal is the first skill of this chapter. The GHz figures are rhythms, and rhythms are one line of a three-line story (rhythm, workers, work-per-beat).",
        "Bring in generation: three years is several processor generations. Each generation finishes more work per beat than the last — so the new chip's 2.2 billion beats each accomplish more than the old chip's 3.4 billion. Whether that closes the gap depends on the specific chips — which is why same-generation comparisons are the honest ones, and cross-generation ones need reviews or benchmarks, not arithmetic on the label.",
        "Bring in the helpers: the new thin laptop likely also carries a faster, newer cabinet (SSD) and perhaps more desk (RAM), and the old gaming machine's strengths were bought for games three years ago — its heavy cooling and its age tell you its sprint habits, not its today.",
        "The honest verdict: on paper the old number is bigger; in daily life the new machine likely feels faster for ordinary work, and certainly does for storage-heavy tasks — but the only trustworthy answer comes from measured comparisons (professional benchmarks, which you now know how to read: they test work finished, not rhythms) or from trying both machines on your own work.",
        "The lasting sentence: GHz compares rhythms; generations differ in what a beat is worth. Comparing across generations by rhythm alone is comparing two prices in two currencies.",
      ],
    },
    {
      title: "Worked example 3 — The full specification sentence",
      setup: "A shop page reads: Processor: 8 cores, 2.4 GHz (boost 4.6 GHz), current generation; 16 GB memory; 512 GB SSD. Build the complete plain-English translation, and then say who this machine is for.",
      steps: [
        "Translate the processor line with all three numbers: eight workers share the chip; the sustainable rhythm is 2.4 billion beats per second; when work is heavy and the chip is cool, the rhythm sprints to 4.6 billion in bursts; and current generation means each beat finishes more work than last year's beats did.",
        "Translate the helpers: a 16 GB desk — broad working space for many open programs; a 512 GB solid-state cabinet — fast and quiet keeping for a serious library of files. (Chapters 3 and 4 own these parts; here they are named as the CPU's support team.)",
        "Assemble the whole sentence: a current-generation office of eight workers, beating at 2.4 billion with bursts to 4.6, at a broad desk beside a fast cabinet. That is the machine, honestly said.",
        "Say who it is for: someone with many things at once — a working household's shared machine, a developer or analyst, a serious multi-tab life — and also anyone with bursts of heavy work, because the sprint and the fast cabinet serve bursts well. It is more machine than a browsing-and-messages life needs, which is a fact about the buyer, not a flaw in the machine.",
        "The lasting lesson: a specification sheet is a biography in shorthand. You have just read one fluently — and reading them fluently is the practical end of this entire chapter.",
      ],
    },
  ],
};
