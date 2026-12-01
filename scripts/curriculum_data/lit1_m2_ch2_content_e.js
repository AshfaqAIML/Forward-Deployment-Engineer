// Course 1 (lit1) — Module 2 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Try every exercise before looking at any answer. Several of these questions give you specification lines with no real-world chips named — they are deliberately generic so the skill, not the shopping, is what you practise. Answers are in the Answer Key at the very end of this chapter, kept separate as always.",
    beginner: [
      { q: "B1. What do the letters CPU stand for, and what is the part's one-sentence job?", hint: "Central Processing Unit — and the job is the clerk's job you have known since Module 1." },
      { q: "B2. What does 2.5 GHz mean, in plain words?", hint: "Giga = billion; hertz = cycles per second. One sentence about beats." },
      { q: "B3. Name the CPU's two humble helpers from Lesson 1 — the seat and the hat — and say what each does.", hint: "One holds the chip firmly and makes replacement possible; one carries heat away and permits full speed." },
    ],
    intermediate: [
      { q: "I1. A specification says: 4 cores, 2.0 GHz, boost to 3.6 GHz. Translate the whole line honestly, and name the two things the line does not tell you.", hint: "Workers, all-day rhythm, sprint pace — then the blind spots: work per beat (generation) and whether the helpers can keep up." },
      { q: "I2. Your friend complains: my new 6-core phone is not faster than my old 2-core phone at loading my one favourite game. Using the in-tray picture, explain exactly what is and is not happening.", hint: "One game loading is what kind of task in the tray? What do extra workers do to that kind of task — and what would have made it faster?" },
      { q: "I3. Why does the memory sit close to the CPU on the motherboard, while the drive connects farther away? Answer using the desk, the cabinet, and the word toll.", hint: "Distance is destiny: which helper must be reached at full speed, billions of times a second — and which is walked to only occasionally?" },
    ],
    challenging: [
      { q: "C1. Machine X: 3.4 GHz, 2 cores, three generations old. Machine Y: 2.2 GHz, 6 cores, current generation. Both have the same memory and drive. For each of these lives, choose the machine and defend it in two sentences: (a) a writer with one writing program open all day; (b) a family sharing one machine with many simultaneous users; (c) a small business running a till, inventory, and music at once.", hint: "Remember the currency warning: rhythms from different generations are prices in different currencies. Let the life's shape — one-thing, many-things — decide, with generation as the tiebreaker." },
      { q: "C2. Explain, in five sentences, why the industry moved from making one worker ever faster to putting several workers on one chip. Use the words rhythm, heat, cooler, workers, and throughput.", hint: "The story has a physics centre: faster rhythms mean more heat; heat is the budget; the cooler is the bank. What was the way out that kept improving throughput without melting the budget?" },
      { q: "C3. You must help your grandmother buy her first computer. She will use it for video calls, photos, and news, and she has never typed quickly. Write the five questions you would ask yourself before choosing, and say which of the chapter's three numbers (workers, rhythm, generation) matters least for her.", hint: "Her work is light and steady — what does that say about the budget's best use? And after the CPU: what helpers and what shape would serve a first-time user best? (Module 1's lessons are allowed in your answer.)" },
    ],
  },

  revision: [
    "The CPU — Central Processing Unit — is the processor: a small dark chip, smaller than a biscuit, holding billions of microscopic switches, sitting in a socket on the motherboard under a cooler. The worker, the clerk, the part called the brain.",
    "The brain metaphor stops at thinking: the CPU follows instructions, literally and astonishingly fast. Intelligence you see in software is people's lists, run at this speed.",
    "The room around it: the socket (the seat — firm, lockable, replaceable), the cooler (the hat — carries heat, permits full speed), the memory close (the desk — fast reach, billions of visits), the drive far (the cabinet — large keeping, a toll per walk).",
    "Hertz counts rhythms: 2.5 GHz means two and a half billion beats per second. A cycle is one beat, one opportunity to advance work — tasks take one beat, several, or share beats; nothing guarantees one task per beat.",
    "The three blind spots of GHz: work per beat (generation), workers (cores), and the helpers' ability to keep up. Same-generation comparisons only; cross-generation comparisons are prices in different currencies.",
    "Boost (turbo) is the sprint: a real, temporary rhythm rise when work is heavy and the chip is cool — the first number on the sheet is the promise, the second is the bonus.",
    "A core is one complete worker inside the one chip. Workers scale the many; rhythm scales the one. Eight tasks on four workers finish in two rounds, not eight — but one enormous task takes one worker's time on any machine.",
    "Choosing: sort the life (one-thing, many-things, steady), match the number that serves it, and prefer the current generation. The work question comes before every number. Next chapter: the desk itself — RAM, the helper you can feel.",
  ],

  engineering: [
    "Programming: every line of code you will ever write becomes the CPU's sheets — and performance-minded programmers think in exactly this chapter's pictures: is this task one big sheet or many small ones? Can it be split for the workers? Is the algorithm doing more beats than the job needs? The vocabulary of optimisation is workers, rhythms, and beats.",
    "FDE work (Forward Deployed Engineering): when our engineers size a deployment, the processor questions are these: how many workers does the workload need, what rhythm does each task demand, and can the memory and storage keep the workers fed? A mis-sized CPU starves the software or wastes the budget — and the sizing begins with the work question, exactly as this chapter taught you to begin.",
    "Data work: analysts feel cores directly — a big computation that runs in one sheet takes one worker's time, while a data pipeline split into many small jobs finishes four or eight at a time. Knowing when to split work (and when splitting's overhead costs more than it saves) is this chapter applied weekly in every data team.",
    "Artificial intelligence: training modern AI models is the ultimate many-tasks workload — arithmetic by the trillions, split across thousands of workers in data centres. The story of AI hardware is the story of this chapter's ending: more workers, newer generations, fed by broad desks — the in-tray picture at planetary scale.",
    "Your next step in this module: Chapter 3 walks one metre across the motherboard to the CPU's nearest helper — memory, RAM, the desk. You will learn what it holds, why its size changes how many programs live comfortably, and why the single cheapest upgrade for an older machine is often found there.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "Central Processing Unit — the processor, the chip that runs the instructions.",
        "Its one-sentence job: it fetches, decodes, and executes instructions — taking one tiny order at a time and doing it exactly, billions of times per second. The worker; the clerk; the brain that does not think.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "2.5 GHz means the processor's rhythm is two and a half billion cycles per second — two and a half billion beats every second, sustained all day.",
        "The honest footnote the sentence deserves: it is a rhythm fact, not a performance verdict. What each beat accomplishes depends on the generation, and how many tasks finish depends on the workers.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The socket — the seat: the CPU's permanent position on the motherboard, with a locking mechanism that holds the chip's contacts firmly and makes replacement possible without solder.",
        "The cooler — the hat: the metal block, fins, and fan pressing onto the chip, carrying its heat away. Without it the chip would slow itself to survive; with it, full speed — and the sprint — are permitted. The fan's rising hum under load is this part working.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The translation: four workers share the chip; the sustainable all-day rhythm is two billion beats per second; when work is heavy and the chip is cool, the rhythm sprints to 3.6 billion in bursts.",
        "What it does not tell you: first, the generation — how much work each beat finishes — so a newer lower-numbered chip could outperform it; second, the helpers — whether the desk (memory) is broad enough and the cabinet (drive) fast enough to keep four workers fed. A fast team at a narrow desk still delivers a slow machine.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "What is happening: loading one game is one heavy task — one sheet in the in-tray. One worker takes it; the other four workers wait. Extra cores scale the many, not the one, so the loading time is set by per-beat performance (rhythm and generation), not by the worker count.",
        "What is not happening: the phone is not faulty and the cores are not wasted in general — the same six workers serve the many small tasks of everyday phone life (calls arriving, notifications, music, background updates) four or six at a time.",
        "What would have made the game load faster: a newer generation (more work per beat), a faster storage cabinet (much of loading is fetching from storage), or more memory — the helpers again. The lesson is the two-sided sentence: workers scale the many; rhythm (and the cabinet) scales the one.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Because distance is destiny inside a computer, and the two helpers are visited at utterly different rates. The memory — the desk — is reached billions of times per second: every instruction and every piece of working data passes through it. That reach must be short and fast, so the slots stand a hand-span from the CPU, engineered for speed.",
        "The drive — the cabinet — is walked to only occasionally: programs are fetched once at launch, files are read and saved in bursts. Its virtues are capacity and permanence, not immediacy, so it connects through slower, longer paths — and each visit pays the toll of distance.",
        "The sentence to keep: the desk is visited at beat speed, the cabinet at task speed. Motherboard geography is that single fact, drawn in slots and sockets.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "(a) The writer: one writing program, all day — a single-sheet life. Machine X's higher rhythm suits single tasks, but its three-generation age means each of its beats accomplishes less; still, for one steady writing program, either machine is comfortably enough, and the honest answer is that the CPU hardly matters for this life — choose on screen, keyboard, and budget, and if forced to pick from the two, either serves. (Full credit for noticing the CPU is not the deciding part.)",
        "(b) The family: many simultaneous users, many tasks at once — the shared in-tray. Machine Y's six workers drain that tray far better than X's two, and its current generation closes the rhythm gap anyway. Y, clearly.",
        "(c) The small business: till, inventory, music — again many-things-at-once, if lighter. Machine Y again, with margin; two workers would juggle noticeably under end-of-day receipt bursts. The defence sentences should each name the life's shape and let the matching number decide, with generation as the tiebreaker — exactly the frame the chapter built.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "A model five sentences: For decades, the industry raised the processor's rhythm — more beats per second meant more work per second, and each raise also meant more heat, which the cooler had to carry away. Eventually the heat budget became the wall: beyond a certain rhythm, no practical cooler could keep the chip cool enough to run honestly at that pace all day. So the industry changed direction: instead of one ever-faster worker, it placed several workers on one chip, each at a sustainable rhythm the cooler could afford. Throughput kept rising — more tasks finished per second — even though any single worker's rhythm stopped climbing. That is why a modern processor is a team in one body, and why the numbers that matter are now workers and generations, not rhythm alone.",
        "Any five sentences using the five words and carrying the story — rhythm rises, heat follows, cooler is the bank, workers were the way out, throughput was the goal — earn full credit.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The five questions: (1) What is her real work — calls, photos, news: a light, steady life? (2) What shape suits a first-time user who has never typed quickly — a tablet with a stand and a big screen, touch-first, per Module 1's hands question? (3) What helpers does that life need — a modest desk and cabinet serve browsing and calls; a fast cabinet (SSD) keeps it feeling quick for years? (4) What generation rule applies — any current-generation processor, even the humblest, serves a light life well? (5) What support surrounds the machine — who sets up her password and her photo backups, per Module 1's safety habits?",
        "Which CPU number matters least for her: the workers — her tasks are few and light, so extra cores would idle; rhythm matters little for the same reason. Generation matters most (it decides how the machine will feel in its fifth year), which conveniently is the number that every current machine satisfies by simply being new.",
        "The deeper point for full credit: for light lives, the CPU is nearly a commodity — budget belongs in the screen, the shape, the storage speed, and the human support. Knowing when the processor does not matter is as valuable as knowing when it does.",
      ],
    },
  ],
};
