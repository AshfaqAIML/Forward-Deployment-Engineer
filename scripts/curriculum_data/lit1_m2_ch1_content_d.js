// Course 1 (lit1) — Module 2 Chapter 1 content, part D: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Try every exercise before looking at any answer — the sorting skills of this chapter are exactly the ones the exercises test, and the attempt is the learning. Answers are collected in the Answer Key section at the very end of this chapter, kept separate so your eyes cannot arrive there by accident.",
    beginner: [
      { q: "B1. What is the touch test, and what two halves does it sort everything into?", hint: "Point, tap, hold — which half answers yes?" },
      { q: "B2. Name the six internal parts of a desktop case, with one job word each.", hint: "Foundation, worker, desk, cabinet, feeder, cooler — the room has exactly six important residents." },
      { q: "B3. Which is a peripheral: the power supply, the speakers, or the motherboard?", hint: "Apply the unplugged-and-still-running test — and remember you cannot unplug an internal part without opening the case." },
    ],
    intermediate: [
      { q: "I1. Sort these into stage drawers AND inside/outside: trackpad, HDD, printer, RAM, USB stick, fan. Give both sorts for each, as a six-row table.", hint: "Each part gets two labels — one from Figure 2.1, one from Figure 2.2. The fan is internal but serves no single information stage; note that honestly." },
      { q: "I2. A friend says: my laptop has 512 GB of memory, so it must be fast. Using this chapter and Module 1, explain the two different parts they have confused, and what each one's size actually affects.", hint: "Which part is measured in hundreds of GB, and which in a handful of GB? Desk versus cabinet — and what each size changes about daily life." },
      { q: "I3. Why does a desktop make a better upgrade machine than a phone, even though their internal parts have the same names? Use the inside-outside test and the shapes lesson from Module 1.", hint: "What can be reached without destroying the wall — and which shape keeps its wall easy to open?" },
    ],
    challenging: [
      { q: "C1. You are given a sealed mystery box with a cable port on the outside. Using only the sorting system of this chapter, list the questions you would ask and the checks you would perform to describe its hardware — without opening it.", hint: "Ask what can be observed from outside: ports found, cables that fit, what happens when peripherals are attached, what hums, what the specification label says. Sorting by stage and place can happen from outside the wall." },
      { q: "C2. A specification sheet says: 6-core processor, 16 GB RAM, 1 TB SSD, 15-inch screen, 4 x USB, wireless yes. Translate it fully into the clerk-desk-cabinet-doorways language, then say in two sentences what kind of user this machine suits.", hint: "Every line is one part with a name and a size. The user question is the partnership question: whose work fits this desk and cabinet?" },
      { q: "C3. Explain, in five sentences, why a phone and a desktop are the same machine and different machines at once — using at least four of this chapter's terms (internal, peripheral, stage, port, cable, motherboard).", hint: "Same parts list and same four stages; different wall-openability, different peripheral guests, different port count. The truth is in both halves of the sentence." },
    ],
  },

  revision: [
    "Hardware is every physical part — the touchable half. Software is the instructions. The touch test sorts any object in two seconds: point, tap, hold.",
    "Sorting test one — the stage drawers: input hardware carries information in; processing hardware does the work; output hardware carries results out; storage hardware keeps files safe. Every part serves a drawer; two edge cases to remember: the touchscreen serves two stages, and RAM sits in processing, not storage.",
    "Sorting test two — the place test: internal parts hide inside the case (motherboard, processor, memory, drive, power supply, fan); peripherals stand outside and unplug (screen, keyboard, mouse, printer, speakers, USB stick). The test: unplug it and the machine still runs.",
    "The six residents of the case: the motherboard (foundation), the processor (worker), the memory (desk), the drive (cabinet), the power supply (feeder), the fan (cooler). Six names, no more mystery.",
    "The connectors' corridor: ports are the doorways on the wall, cables are the corridors information walks, wireless links are the same job done by radio. Chapter 6 names them all properly.",
    "Every practical hardware question is one of three: what does it do (stage), can I add it (peripheral or reachable internal), can I swap it (shape decides — desktops open, phones seal).",
    "Before moving on: test yourself without notes — recite the six internal parts, sort any five nearby objects by stage and place, and translate one line of a specification sheet. Chapter 2 takes the most important internal part, the processor, and finally gives the clerk a full biography.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): our engineers begin every customer engagement with a site survey — and a site survey is exactly this chapter performed professionally: walk the room, name the machines, list their parts by stage, mark what is internal and what is peripheral, and inventory the ports and cables. The chapter's double-sort table is the amateur version of a professional deliverable.",
    "Programming: every program you will write runs on hardware whose names you now know, and performance work is the art of fitting programs onto the desk and the clerk efficiently. When a program is slow, the engineer asks the machine's map: is the clerk busy, is the desk crowded, is the cabinet slow? The vocabulary of optimisation is the vocabulary of this chapter.",
    "Data work: analysts move data between desks, cabinets, and portable drawers daily. Knowing whether a dataset lives on a spinning HDD or an SSD — the two cabinet designs this chapter named — often decides whether an analysis takes minutes or hours, and whether copying it to the desk first is worth it.",
    "Artificial intelligence: training a modern AI model is a hardware story before it is a software story — enormous cabinets of data, broad desks of memory, and specialists doing the arithmetic. The model is software; the training run is this chapter's parts, working at full stretch for weeks.",
    "Your next step in this module: Chapter 2 takes the processor — the clerk you have imagined since Module 1 — and gives it a full biography: what it is made of, what its speed numbers mean, what cores are, and why it is called the brain. Every later chapter of the module stands on the map you just drew.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The touch test asks one question: can I point at it, tap it, or hold it? If yes, it is hardware; if no, it is software.",
        "The two halves it sorts everything into are hardware (the physical parts) and software (the instructions that tell the parts what to do). The test never fails and takes two seconds — the mouse passes, the operating system fails, the song file fails though it lives on hardware that passes.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The six: motherboard — foundation; processor — worker; memory — desk; drive — cabinet; power supply — feeder; fan — cooler.",
        "Any wording that pairs each name with its job word earns full credit. If you wrote seven or five, check what you added or dropped — the power supply and the fan are the two most forgotten, and the two you hear (the hum) and depend on most.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The speakers. They stand outside the case, join by cable or wireless, and the machine still runs without them — the unplugged-and-still-running test passes.",
        "The power supply and the motherboard are internal: both live inside the case, and neither can be removed without opening it (and in the power supply's case, without the machine dying entirely).",
      ],
    },
    {
      ref: "I1",
      answer: [
        "trackpad — input, inside-by-nature (built into the machine's body, peripheral by job). HDD — storage, internal. printer — output, outside (peripheral). RAM — processing, internal. USB stick — storage, outside (peripheral). fan — processing support (cooling the workers), internal.",
        "The honest note the table deserves: the fan serves no information stage at all — it serves the parts that do, which is why it earns its place in the processing box as support, and why sorting systems need an occasional honest asterisk.",
        "Six rows, two labels each, one asterisk — that is a complete answer. The trackpad row shows the built-in nuance: peripheral by nature, built-in by placement, which the unplugged test would fail but the job description passes.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The confused parts: memory (RAM) and storage (the drive). 512 GB is a cabinet size — a storage figure. Memory sizes are the small handfuls: 4, 8, 16 GB. The friend has called the cabinet memory.",
        "What each size affects: a bigger cabinet (512 GB) means more files fit — more photos, films, apps; it does nothing for speed unless the old drive was full. A bigger desk (more RAM) means more programs and bigger documents stay open comfortably before the machine starts juggling. Speed of the clerk is a third thing entirely — neither number measures it.",
        "The repair for the sentence: my laptop has 512 GB of storage and 16 GB of memory — now each number sits with its part, and the machine's behaviour becomes predictable from them.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Because reachability differs by shape, even with identical part names. A desktop's case opens with a screwdriver: memory and drives are classic afternoon upgrades, and the parts are mounted to be reached. A phone's wall is glued and its parts are soldered — the same-named parts are physically fused to the foundation.",
        "The inside-outside test explains it: in a desktop, the boundary between internal and peripheral is a real, openable wall with standard parts behind it; in a phone, the boundary is a permanent seal, and the only flexible edge is the port — the peripherals you plug in or pair by radio.",
        "The practical rule it produces: buy a desktop to grow, buy a phone complete. Module 1's shapes lesson predicted this; this chapter's sorting system explains the mechanism.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The questions and checks, in order: What ports does the outside show? (Count and describe each doorway — USB shapes, round power, network rectangle.) What cables fit? (Each cable that fits is a corridor the box can use.) What does the label say? (Specification labels usually name the internal parts: processor, memory size, storage size — the maker's own inventory.) What happens when peripherals are attached? (A screen shows, a keyboard types — output and input confirmed working.) What hums and warms? (A fan means working internals generating heat.)",
        "Then the sorting happens from outside: the label names the internals (processing and storage drawers, inside); the working attachments demonstrate the peripheral relationships (input and output drawers, outside); the ports list the possible corridors. A surprisingly complete hardware description exists without ever breaching the wall — which is exactly how you should treat a sealed machine.",
        "The deeper point: the sorting system is observational, not surgical. You have just done what a professional does with any unknown machine: read the label, walk the ports, test the edges, and only then decide whether opening it is worth breaking the seal.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The translation, line by line: a six-core clerk (six workers sharing the fetching and executing); a 16 GB desk (a broad working surface — many programs open comfortably); a 1 TB solid-state cabinet (a thousand gigabytes of fast, quiet, chip-based keeping); a 15-inch picture (the screen's diagonal); four USB doorways (plus whatever else the sheet lists); radio instead of wires where possible.",
        "The user it suits: someone with heavy open work — large documents, many programs at once, big libraries of photos or films — because the broad desk and the big fast cabinet are exactly what heavy open work wants. A light user (browsing, messages, streaming) would pay for desk and cabinet they would never fill.",
        "Notice what the translation just did: the spec sheet became a sentence about a person. That is the partnership question applied to hardware — and it is the honest core of every buying decision.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "A model five sentences: A phone and a desktop are the same machine because both run the same four stages and carry the same named internal parts — a motherboard as foundation, a processor as worker, memory as desk, a drive as cabinet — with an operating system managing them all. They are different machines because their walls differ: the desktop's case opens with a screwdriver, so its internal parts can be swapped and its peripherals attach by many ports and cables; the phone's wall is sealed and glued, so its parts are permanent and its flexible edge is one port plus radio links. The desktop's stage parts are also mostly peripherals outside the case; the phone's are packed behind one glass surface that serves input and output at once. So the sorting system — stage, place, port — describes both completely, and the difference it reports is not kind but degree of openness. Same map, different city walls: that is why they are the same machine and different machines at once.",
        "Any five sentences using four of the chapter's terms and ending on the same two-sided truth earns full credit. If your version says only same or only different, one half of the seeing is still to do — re-read the worked examples and try again tomorrow.",
      ],
    },
  ],
};
