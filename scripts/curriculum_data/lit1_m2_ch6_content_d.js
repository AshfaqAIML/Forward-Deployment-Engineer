// Course 1 (lit1) — Module 2 Chapter 6 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures close the module. The first — the corridor map — completes the joining story: the wall of named doors, the cables that walk out of them, and the dashed wireless road beside them. The second — the whole machine — is the module's certificate drawn: every chapter's territory assembled into one object, the picture you should be able to redraw from memory for the rest of your computing life.",
    figures: [
      { number: "Figure 2.11", ref: "Lesson 1", note: "The corridor map: the machine's wall of five named doors (USB, power, screen, audio, network), the peripherals beyond it, cables as solid corridors, and the wireless road dashed in orange — every peripheral friendship begins at a port." },
      { number: "Figure 2.12", ref: "Lesson 3", note: "The whole machine: the case with the CPU and cooler, RAM, drive, power supply, fan, and motherboard; the wall's ports (USB x2, power, screen, audio, network); and outside, the peripherals joined by cables and wireless roads — six chapters in one picture." },
    ],
    tables: [
      "One table supports this chapter: the port inventory in Guided practice — your own machines' doors, named by family, with what travels through each and what is plugged in today. It is the module's final worksheet, and together with Chapter 5's device census it completes the whole-household map the module has been building since Chapter 1.",
    ],
  },

  practical: [
    "Every unboxing: the recognition habit names the new machine's doors in a two-second glance per port — five shape families and the makers' symbols cover nearly every machine you will ever meet, and the describe-and-symbol fallback covers the rest.",
    "The cable drawer, cured: reading cables by job (joins what, carries what) sorts any drawer in minutes; the label-or-let-go rule keeps it sorted; and the masking-tape label is the honest professional tool every household can own.",
    "Choosing wire or wireless by job: fixed heavy work keeps the corridor (the desk's screen, the wired desk, the backbone), freedom of movement takes the road (the earbuds, the sofa, the pocket) — and the trade's three lines (batteries, walls, capacity) are the reasons you can recite.",
    "The quiet services respected: vents kept clear (the blanket mistake avoided), dust's roar recognised and professionally cleaned, the power supply's completely-dead symptom diagnosed calmly — wall, cable, then the feeder — and never opened.",
    "The whole machine narrated: the capstone story — one keypress from wall to lit pixel — is the module's practical certificate, ready for the dinner table, the shop, and every relative's purchase phone call from now on.",
  ],

  mistakes: [
    { mistake: "Reading cables by look instead of job.", why: "Cables look alike — black, coiled, anonymous — so households keep them all, fear them all, and cannot find the needed one among them. The terror of the drawer is a sorting failure, not a storage failure.", fix: "Apply the two questions to every cable you own once: joins what, carries what — the plugs answer both. Label the keepers, let go of the unnameables. After one afternoon of this, the drawer is a library instead of a swamp, and no future cable enters it unlabelled." },
    { mistake: "Forcing a plug that does not fit.", why: "Impatience and fear of looking ignorant make beginners push against ports — and force defeats the doors' kindness, bending pins and cracking sockets that a gentle retry would have saved. The underlying error is not knowing that the shapes are a designed agreement.", fix: "Trust the design: for common ports, the right plug is the one that fits without force. If a plug resists, stop — check orientation (many USB shapes fit one way only; the oval forms fit both), check the family (a similar-looking charging shape is not the same door), and try the turn. A port that never accepts the plug is telling you something; listen before you lean." },
    { mistake: "Treating wireless as an upgrade everywhere.", why: "Wireless is newer and tidier, so beginners assume wired is obsolete — then wonder why the office desk still has a network cable, the studio still wires its speakers, and the television's film stutters on the far side of the house. The road's trade-offs are invisible until they bite.", fix: "Choose by job, with the three trade lines: batteries (every wireless guest must be fed), walls and distance (the road degrades physically), and capacity (the corridor's speed never wavers). Fixed heavy work keeps the wire; movement takes the radio. The most satisfied households use both on purpose — and can say why." },
    { mistake: "Blocking the machine's breath.", why: "The case is a wind tunnel, but it looks like a box and gets used like one — a laptop on a blanket, a desktop pushed flush against a wall, a console in a closed cabinet. The vents block, the airflow dies, and the machine slows itself or roars trying to survive.", fix: "Honour the breath: hard, flat surfaces for laptops (a tray on the sofa, a riser on the desk); a hand's width of clear air behind every vent; and the roar-under-light-work recognised as dust's symptom, for a professional cleaning rather than a new machine. The quiet services ask little and repay with years." },
    { mistake: "Believing the module ends at its pages.", why: "Finished chapters feel like finished learning, and the vocabulary fades within weeks if it is never spoken. The buyer who could translate specification sheets in December forgets the tiers by March — not from laziness, but from silence.", fix: "Take the inventory aloud, now, and again in a month: recite the residents of the case, translate one real sheet, name the three limits, recite 3-2-1, name the five door families, and tell the capstone story to a person. Spoken knowledge is kept knowledge — and the next module assumes you own every word." },
    { mistake: "Opening the power supply (or ignoring that rule's cousins).", why: "Curiosity and a screwdriver meet a sealed box, and the feeder — unlike every other case part — holds dangerous charge even after unplugging. The rule exists because the danger is invisible and the part never needs home service anyway.", fix: "The safety sentence, memorised: never open a power supply. Everything else in the case is screwdriver-gentle (desktops), but the feeder is the electrician's territory — and when it fails (the completely-dead machine), the conversation is with a shop, not with a screwdriver. Knowing which parts are home territory and which are not is itself module knowledge, used correctly." },
  ],

  guided: [    {
      title: "Activity 1 — The port inventory (15 minutes)",
      text: "Walk the wall of every machine in your household (the desktop, the laptop, the television — the phone's single door counts too). Complete the table: each port, its family (or honest description), what travels through it, and what is plugged in today. The first row is a completed pattern.",
      tableNote: "Table 1 — My household's doors",
      headers: ["Machine", "Port (family or description)", "What travels through", "Plugged in today"],
      widths: [18, 30, 26, 26],
      rows: [
        ["Laptop", "USB (flat rectangle, trident symbol)", "Power and information", "Wireless mouse receiver"],
        ["(your machine)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your machine)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your machine)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your machine)", "(fill in)", "(fill in)", "(fill in)"],
      ],
      tableAfter: "Read the finished table as your household's door census — and alongside Chapter 5's device census, the whole map is complete: what you have, what it does, and how it is joined. Keep both tables: the next module's practical work (files, apps, settings) will refer back to them, and a year from now they will read as a snapshot of your household's machine, drawn by its owner.",
    },
    {
      title: "Activity 2 — The cable drawer sort (one evening)",
      text: "Perform the lesson's drawer sort for real: gather every cable in the house, sort by job using the plug shapes, label the keepers (masking tape and pen), and set the unnameables for recycling. End with the drawer's honest totals — how many per job — and the one-sentence answer to which cable the household could least afford to lose. This is the module's most immediately satisfying activity; the drawer never forgets it.",
    },
    {
      title: "Activity 3 — The redraw and the telling (20 minutes)",
      text: "The module's final activity, in two parts. First, the redraw: close the book and draw Figure 2.12 from memory — the case, its residents labelled, the wall's doors, the outside's devices. Compare honestly with the book's picture; what you kept is yours, what you lost is one chapter's re-read. Second, the telling: tell the whole-machine story aloud to a person — the ten-to-fifteen-sentence version from Lesson 3's exit ticket — and invite one question. The redraw proves the map; the telling proves the story; together they close the module the way it deserves to be closed.",
    },
  ],
};
