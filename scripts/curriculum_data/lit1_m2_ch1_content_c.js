// Course 1 (lit1) — Module 2 Chapter 1 content, part C: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures carry this chapter, and both are reference maps rather than lesson illustrations — you will return to them from every later chapter of the module. The first is the hardware map: the four stage drawers with their example parts. The second is the inside-outside picture: what hides in the case, and what stands around it.",
    figures: [
      { number: "Figure 2.1", ref: "Lesson 1", note: "The hardware map — four boxes, one per stage: input hardware (keyboard, mouse, touchscreen, microphone, camera, scanner), processing hardware (processor, memory, motherboard, graphics card), output hardware (screen, speakers, printer, headphones), storage hardware (HDD, SSD, USB stick, memory card)." },
      { number: "Figure 2.2", ref: "Lesson 2", note: "Inside and outside — the case (motherboard, processor, memory, drive, power supply, fan) beside the peripherals (screen, keyboard, mouse, printer, speakers, USB stick), with the unplugged-and-still-running test along the bottom." },
    ],
    tables: [
      "One table supports this chapter: the double-sort worksheet in Guided practice — your own eight parts, sorted by stage AND by place, with a job sentence each. Filling it is the chapter's core skill performed on your own hardware; keep it, because Chapter 6's port inventory will extend it.",
    ],
  },

  practical: [
    "Repair conversations: you can now describe any fault with part names sorted by stage and place — the sentence my machine turns on but the screen stays dark, and I checked the cable and another screen puts you in the top tier of repair customers and saves diagnosis fees.",
    "Shopping with specification sheets: a spec list is this chapter's sorting system printed by a shop. You can translate every line — processor, memory, SSD, ports — into the clerk, the desk, the cabinet, and the doorways, and compare machines by what the parts do rather than by price alone.",
    "Household teaching: the inside-outside picture settles the common family question of what can be added or replaced without danger — peripherals unplug; internals need the case opened and, on phones and tablets, an expert.",
    "Upgrade decisions: before replacing a whole slow machine, you can now ask the two-question analysis from the worked examples — which limit is straining, and which internal parts can this shape of machine swap? In a desktop that question often costs a fraction of a new machine.",
    "Cable-and-port confidence: the shapes of ports are designed to prevent wrong insertion, and cables are named by what they join and carry. Desk setup stops being frightening and becomes reading — a skill every shared office and every new home will exercise for you.",
  ],

  mistakes: [
    { mistake: "Calling software a part, or a part software.", why: "The two halves blur in daily speech — people say the machine is broken when a program misbehaves, and buy hardware to fix software problems. The classic form: buying a new mouse when the problem is a frozen program.", fix: "Apply the touch test, strictly and out loud until it is a reflex: can I point at it, tap it, hold it? The answer sorts every object in one second. Then apply the stage test to the hardware side — the two tests together describe anything completely." },
    { mistake: "Putting memory in the storage drawer.", why: "RAM holds information, and storage holds information, so the beginners' filing instinct puts both in one place. The consequences are expensive: buying more storage to fix a crowded-desk problem, or more memory to fix a full-cabinet problem.", fix: "Fix the two Module 1 pictures in place: memory is the desk — temporary, emptied at power-off, serving the clerk's current work; the drive is the cabinet — permanent, safe at power-off, holding files. When you hear memory, picture the desk. When you hear storage, picture the cabinet. Never swap them again." },
    { mistake: "Treating the case as unknowable.", why: "The sealed box hums and glows and refuses to explain itself, so beginners conclude its contents are beyond them — and then cannot read specification sheets, cannot describe faults, and overpay for advice they could have reasoned out.", fix: "Name the six: motherboard, processor, memory, drive, power supply, fan. That is the whole important population of the case. Every specification line and repair conversation now has anchors, and the box stops being a mystery because you have walked its room on paper." },
    { mistake: "Assuming every machine can be upgraded the same way.", why: "The internal parts are the same in name across shapes, so beginners assume they are equally reachable. In a desktop the case opens with screws; in a phone the case is glued and the parts are soldered.", fix: "Ask the shape question before the upgrade question: what shape is this machine (Module 1 Chapter 5)? Desktop — upgrades are a screwdriver afternoon. Laptop — partial, model-dependent. Phone — buy the right machine the first time, because the wall is sealed. Shape decides what the sorting system can do for you." },
    { mistake: "Believing wireless means cable-less living is always better.", why: "Wireless is newer and feels cleaner, so beginners assume wires are a failure state waiting to be fixed. But wires remain the fastest, most reliable roads, and wireless costs batteries and can weaken with distance and walls.", fix: "Choose by the job, not by fashion: fixed heavy work (the desk screen, the studio, the data centre) keeps cables; freedom of movement (the earbuds, the sofa laptop) takes radio. Ask of every link: joins what, carries what, and does it need to move? Then cable or wireless answers itself." },
  ],

  guided: [
    {
      title: "Activity 1 — The double-sort worksheet (15 minutes)",
      text: "Copy the table and fill it for eight real parts of the machine nearest you — real names from this chapter, not invented ones. Include at least one internal part and at least three peripherals. Row one is a completed pattern; the last column asks for one sentence of your own words.",
      tableNote: "Table 1 — My machine's parts, doubly sorted",
      headers: ["Part (real name)", "Stage drawer", "Inside or outside", "The job, in one sentence"],
      widths: [22, 20, 20, 38],
      rows: [
        ["Mouse", "Input", "Outside (peripheral)", "It carries my clicks and movements into the machine."],
        ["(your own row)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your own row)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your own row)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your own row)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your own row)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your own row)", "(fill in)", "(fill in)", "(fill in)"],
        ["(your own row)", "(fill in)", "(fill in)", "(fill in)"],
      ],
      tableAfter: "When your table is full, read down the stage column: do you have all four drawers represented? If not, find the missing drawer's part in your machine — every machine has all four. This table is your machine's passport; Chapter 6 will extend it with the ports and cables column.",
    },
    {
      title: "Activity 2 — The case walk (10 minutes)",
      text: "Without opening anything (never open a plugged-in machine), draw the six internal parts as a simple room map on paper: the motherboard as a big foundation plate, the processor on it, the memory sticks beside, the drive in its bay, the power supply at one edge, the fan near the hot parts. Label each with its name and one job word (foundation, worker, desk, cabinet, feeder, cooler). If you have a desktop at home and feel confident, compare your map with photographs of an opened case online — but the paper map alone completes this activity.",
    },
    {
      title: "Activity 3 — Teach the touch test (5 minutes)",
      text: "Explain the touch test to someone at home, then run it together on ten objects nearby: the mouse (hardware), the game they play (software), the screen (hardware), the song file (software, though it lives on hardware), the fan's hum (hardware working). The disagreements you meet — and you will — are the lesson deepening for both of you.",
    },
  ],
};
