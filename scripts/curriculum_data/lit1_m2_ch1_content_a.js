// Course 1 (lit1) — Module 2 Chapter 1 content, part A.
// Chapter: "What Is Computer Hardware?" (Module 2 — Understanding
// Computer Hardware). Builds on M1 (four stages, two halves, shapes).
// Arithmetic in scripts/lit1_m2_math_check.py. Plain ASCII only.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Understanding Computer Hardware",
    chapter: "What Is Computer Hardware?",
    coverTitle: "What Is Computer Hardware?",
    coverMeta: [
      "Module 2 — Understanding Computer Hardware · Chapter 1 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1 (the four stages, the two halves, the shapes)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 2, Chapter 1: What is computer hardware? · FDE Academy",
    intro: {
      para: "Module 1 gave you the whole machine in outline: four stages, two halves, one manager, and every shape from pocket to national laboratory. Module 2 now walks the touchable half in detail — the hardware. This first chapter draws the map you will use for the whole module: what counts as hardware, how the parts are grouped, and how to name any part you meet.",
      para2: "The chapter is shorter than the Module 1 chapters on purpose. It is a doorway, not a museum. Its three lessons give you the sorting system — hardware by stage, inside versus outside, and the words for the parts that connect everything — and the five chapters that follow each take one room of the house in turn: the processor, memory, storage, the devices you touch, and the ports and cables that join the party.",
      para3: "By the end of this chapter you will be able to look at any machine on any desk and name its parts, sort each into its stage, and say which are internal and which are peripherals. That skill — naming and sorting — is the entire foundation the rest of the module stands on.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. These are the module's foundation words; every later chapter uses them without redefining them.",
    workedIntro: "The worked examples below practise the chapter's sorting skills on real desks. Watch how each step names the part, then names its stage — that two-step naming habit is what the exercises will ask of you.",
  },

  objectives: [
    "Define hardware precisely, and separate it from software with the touch test.",
    "Sort any hardware part into its stage: input, processing, output, or storage.",
    "Name the main internal parts: motherboard, processor, memory, drive, power supply, fan.",
    "Name the main peripherals: screen, keyboard, mouse, printer, speakers, USB stick.",
    "Explain the difference between internal parts and peripherals, and why it matters.",
    "Dismantle the myth of the mysterious box: describe what is inside a desktop case.",
    "Look at any machine and produce a named, sorted inventory of its hardware.",
  ],

  familiar: {
    paras: [
      "Think of a bicycle. You can name its parts without being a mechanic: wheels, frame, handlebars, brakes, chain, saddle, bell. Nobody feels lost looking at a bicycle, because every part is visible and every part's job is guessable from its shape. The pedals clearly push; the bell clearly rings.",
      "A computer feels different only because its most important parts hide inside a box. The screen, the keyboard, the mouse — those you can name already, exactly like bicycle parts. The mystery is the case: the sealed slab or tower that hums. But here is the honest truth of this whole module: there are only about six important things in that box, and each has a name and a job as simple as a bicycle chain.",
      "And one more gift from the bicycle: you already know the difference between the machine and the riding. The bicycle is hardware; balancing and steering — the skill you bring — is you. Module 1 called that the partnership, and it stays true here: this module is about the bicycle. The riding is every later module.",
    ],
    transition: "We begin with the sorting system that organizes everything: the four stages, applied to parts.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Sorting hardware by the four stages",
      paras: [
        "Module 1's four stages are not just a story about information; they are the cleanest filing system for hardware. Every part ever made serves one stage (sometimes two, as you will see), and this lesson walks the four drawers of that filing system one by one.",
      ],
      concepts: [
        {
          term: "Hardware, defined once and for all",
          what: "Hardware is every physical part of a computer system — everything you can point at, tap, or hold. Software is the instructions; hardware is the body that carries them out.",
          why: "Module 1 introduced the two halves in one sentence; this module works the touchable half in full, so the definition must now be exact. Precision here prevents the classic beginner confusion of calling a program a part.",
          how: "Use the touch test, strictly. Keyboard — touch it, hardware. Operating system — cannot be touched, software. A song file — not hardware, even though it lives on hardware. The screen shows the song's name; the screen is hardware. The test never fails, and it takes two seconds.",
          where: "Everything this module examines: the parts inside the case, the parts on the desk, the cables between them, and the parts hidden in phones and tablets.",
          connects: "The touch test is Module 1's two-halves split, sharpened into a working tool. The rest of this lesson hands you the second sorting tool: the stage test.",
        },
        {
          term: "Input hardware — the parts that carry information in",
          what: "Input hardware is every part whose job is carrying information from the world into the machine: keyboard, mouse or trackpad, touchscreen, microphone, camera, scanner.",
          why: "Naming input parts is the first step of describing problems (the keyboard does not respond is a hardware, input-stage sentence) and of buying wisely (does this machine have a camera built in?).",
          how: "Each input part is a translator from a human action to the machine's numbers — Module 1's gate, made of metal and glass. The keyboard translates presses; the mouse and touchscreen translate movements; the microphone and camera translate the world itself. Lesson 1 of Module 1 taught the gate; here you learn the names of its doors.",
          where: "The six daily ones are the module's canon: keyboard, mouse, trackpad, touchscreen, microphone, camera. Everything else — scanner, bar-code reader, game controller — is the same idea in different clothes.",
          connects: "Input hardware is Chapter 5's main subject; this lesson only files it into place. Note the touchscreen's special trick: it serves input and output on one surface — two devices sharing a body.",
        },
        {
          term: "Processing hardware — the parts that do the work",
          what: "Processing hardware is the processor (the CPU), the memory (RAM) beside it, and the boards that connect them — the parts that run the instructions and hold the work in progress.",
          why: "These are the parts hiding in the sealed box, the ones beginners cannot name. Naming them removes the last mystery of the machine — and they are exactly the parts the next three chapters examine in depth.",
          how: "You already know the two stars from Module 1: the processor is the clerk, running billions of tiny instructions per second; memory is the desk the clerk works at, fast and temporary. Around them sit supporting parts: the motherboard, the big foundation board everything plugs into; and in many machines a graphics card, a second specialist processor that builds the screen's pictures. One honest caution: memory (the desk) is processing-side hardware even though it holds information — its job is serving the clerk's current work, not keeping files. That is why it sits in this drawer, not the storage drawer.",
          where: "Inside every computer, phone, and tablet; inside servers by the thousand; even inside embedded computers, in miniature.",
          connects: "Chapter 2 takes the CPU alone, Chapter 3 takes RAM, and the motherboard's connecting job returns in Chapter 6 (ports and cables). This lesson only names them and files them.",
        },
        {
          term: "Output hardware — the parts that carry results out",
          what: "Output hardware is every part whose job is delivering the machine's results to the world: the screen (monitor), the speakers and headphones, the printer, and the small outputs like vibration motors.",
          why: "Output parts are where you meet the machine's answers. Naming them by stage completes the sorting system, and it is the drawer where most household arguments live (the printer chapter of every family's history).",
          how: "Each output part translates numbers back into the world: the screen lights a grid of dots, the speakers push air, the printer throws ink. Module 1's delivery end, named part by part. The screen deserves one special note: its quality is measured in the dots it lights (pixels) — Chapter 5 does that arithmetic properly.",
          where: "The screen and speakers of every device; the printer that is always out of ink; the tiny buzzing motor of a phone — output, all of them.",
          connects: "Output hardware shares Chapter 5 with input — the devices you actually touch are exactly these two drawers, which is why they share a chapter.",
        },
        {
          term: "Storage hardware — the parts that keep files safe",
          what: "Storage hardware is the parts whose job is keeping information permanently, safe without power: the hard disk drive (HDD), the solid state drive (SSD), USB sticks, and memory cards.",
          why: "Everything you value survives on these parts. Module 1's backup rule and units ladder both live in this drawer — and choosing between an HDD and an SSD is one of the few hardware decisions that changes daily life noticeably.",
          how: "Module 1 gave you the picture: the filing cabinet. This module adds the two cabinet designs: the hard disk drive, which stores information on spinning magnetic disks (mechanical, older, cheaper per gigabyte), and the solid state drive, which stores it in chips with no moving parts (faster, quieter, more shock-proof). Chapter 4 compares them honestly and shows what each is best for. The USB stick and memory card are the same chip idea in portable form — cabinet drawers you can carry.",
          where: "Every computer and phone has one of the two drive kinds inside; every keyring and camera bag holds the portable ones.",
          connects: "Storage hardware is Chapter 4's whole subject. And note the trap this drawer sets: RAM is not here. The desk is not the cabinet — Module 1 drew that line, and Chapter 3 will walk it again with numbers.",
        },
      ],
      figure: {
        file: "lit1_m2_ch1_fig1_map.png",
        caption: "Figure 2.1 — The hardware map: every part serves one of the four stages.",
        reading: [
          "Reading the picture: four boxes, one per stage. Input hardware (keyboard, mouse, trackpad, microphone, camera, scanner, touchscreen) carries information in. Processing hardware (processor, memory, motherboard, graphics card) does the work. Output hardware (screen, speakers, printer, headphones) carries results out. Storage hardware (hard disk drive, solid state drive, USB stick, memory card) keeps files safe.",
          "Notice the two special cases the map quietly holds: the touchscreen sits in the input box but also serves output (two devices, one glass); and memory (RAM) sits in the processing box, not storage, because its job is the clerk's current work — the desk is not the cabinet.",
          "Use the map as a game with any object nearby: point at something — a printer cable? the camera in a phone lid? — and name its box. If an item feels like it belongs to two boxes, name both and say which job dominates. That judgement is the whole skill of this lesson.",
        ],
      },
      exercise: {
        title: "Exercise — Sort twelve parts",
        task: "Sort these twelve hardware parts into the four stage drawers, writing the drawer name for each: (1) headphones; (2) RAM; (3) scanner; (4) solid state drive; (5) mouse; (6) motherboard; (7) printer; (8) microphone; (9) graphics card; (10) memory card; (11) trackpad; (12) speakers. Then write one sentence about the two items that could be argued into a second drawer, and say why.",
        hint: "Ask per item: does it carry information in (input), do the work (processing), carry results out (output), or keep files safe (storage)? The arguable two are the desk and the picture-builder.",
        solution: [
          "1 headphones — output. 2 RAM — processing (the desk; serves the processor's current work). 3 scanner — input. 4 solid state drive — storage. 5 mouse — input. 6 motherboard — processing (the foundation board that connects the working parts). 7 printer — output. 8 microphone — input.",
          "9 graphics card — processing (a specialist processor for building pictures). 10 memory card — storage. 11 trackpad — input. 12 speakers — output.",
          "The arguable two: RAM holds information, which whispers storage — but it holds work in progress, not files, and it empties at power-off; its drawer is processing. The graphics card builds pictures, which whispers output — but it does not show them; it prepares them, and the screen delivers. Naming the dominant job of each is the skill.",
          "Check yourself: twelve sorted, plus one honest sentence about the two edge cases. If you put RAM in storage, re-read the desk-and-cabinet paragraph — that distinction is the most useful thing in this chapter.",
        ],
      },
    },
  ],
};
