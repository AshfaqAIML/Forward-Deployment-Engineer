// Course 1 (lit1) — Module 2 Chapter 5 content, part A.
// Chapter: "Input Devices and Output Devices" (Module 2 —
// Understanding Computer Hardware). Arithmetic in
// scripts/lit1_m2_math_check.py (pixels, 24-bit colour).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Understanding Computer Hardware",
    chapter: "Input Devices and Output Devices",
    coverTitle: "Input Devices and Output Devices",
    coverMeta: [
      "Module 2 — Understanding Computer Hardware · Chapter 5 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: M1 (the gate and the delivery); M2 Ch1 (the stage drawers)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 2, Chapter 5: Input devices and output devices · FDE Academy",
    intro: {
      para: "Four chapters of this module have lived inside the case: the worker, the desk, the keeper, and the foundation they stand on. This chapter finally examines the parts you actually touch — the devices that carry the world into the machine and the machine's answers back out to you.",
      para2: "The device chapter earns its place for three reasons. First, these are the parts you choose, use, clean, break, and replace most often — the practical daily surface of computing. Second, the touchscreen has merged two stages into one glass, and understanding what is really happening under your finger is one of the module's most satisfying clarifications. Third, the screen's numbers — pixels, resolution, the counts you meet in every advert — deserve the same honest translation the CPU's numbers received in Chapter 2.",
      para3: "Three lessons carry the work. Lesson 1 walks the input side: the six daily devices, each a translator from a human action to the machine's numbers. Lesson 2 walks the output side, with the screen's grid as its centrepiece and honest words for printers and speakers. Lesson 3 examines the merger — the touchscreen and its relatives — and closes with the choosing and living skills for all the touchable parts.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The device vocabulary is the most everyday in the module — these are the words you will use in shops, in repair conversations, and across the dinner table for the rest of your life.",
    workedIntro: "The worked examples translate the devices' numbers honestly: what a resolution figure actually promises, what a refresh rate does for the eye, and how to kit a desk for two very different people.",
  },

  objectives: [
    "Define input and output by direction of travel: information crossing in at the gate, or out at the door.",
    "Name the six daily input devices and say what each translates (presses, movements, sound, light).",
    "Name the daily output devices and say what each translates back (light patterns, air pressure, ink).",
    "Explain the screen: a grid of pixels, each told its colour many times a second — the picture is built, not sent.",
    "Read a resolution figure like 1920 x 1080 and compute the pixel count honestly.",
    "Explain the touchscreen: an input surface and an output surface stacked in one glass.",
    "Choose devices for a given person and purpose, and care for the ones you own.",
  ],

  familiar: {
    paras: [
      "Think of a busy restaurant again — but this time stand at the door. In one direction, the waiter carries orders from the tables to the kitchen: your words become a note the kitchen can work from. In the other direction, the waiter carries plates out: the kitchen's work becomes something your senses can meet. Two doorways, two directions, one restaurant.",
      "A computer has exactly this arrangement, and you have known it since Module 1: input is the doorway in, output is the doorway out. But now we do what Module 1 promised to do eventually: stand at the doors and meet the staff. The keyboard is a waiter that carries key presses. The camera is a waiter that carries light. The screen is a waiter that carries plates of light. The printer is a waiter that carries plates of ink. Every device you will ever touch is one of these two kinds of staff.",
      "One member of staff deserves a special introduction, because she works both doors at once. The touchscreen — the glass you have tapped thousands of times — is not one device but two: an input surface underneath your finger and an output surface in front of your eyes, stacked in a single pane. Half of this chapter's job is to make that stacking visible; the other half is to give every other touchable part its honest name.",
    ],
    transition: "We begin at the doorway in, with the six translators every beginner should know by name.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The gate: input devices, one by one",
      paras: [
        "Module 1 Chapter 4 introduced the gate in a paragraph; this is the full walk-through. Six devices serve almost every input need in daily life, and each is a translator between a human action and the machine's numbers. Meet them one by one, then meet the rule that sorts anything new.",
      ],
      concepts: [
        {
          term: "The keyboard — words to codes",
          what: "The keyboard translates key presses into codes: each key, when pressed, sends its agreed number into the machine — the character-code numbering from Module 1 Chapter 3, felt under your fingers.",
          why: "The keyboard remains the highest-precision input device in daily life: writing, coding, shortcuts, and commands all flow through it, and its layout is one of computing's most durable standards.",
          how: "Beneath each key sits a switch — Chapter 3's word, now in your hands. Press, and the switch closes: the keyboard's own small brain reports which position changed, and the machine's operating system turns that report into a letter, a number, or a command. Hold a key and the report repeats — which is why held keys type runs of letters. Nothing about the letter travels down the wire; only its code does, and the letter happens at the software's end. That is the translator's whole job: the world's actions become the machine's numbers.",
          where: "The laptop's built-in board; the desktop's separate board; the phone's on-screen board — a keyboard drawn in software on the touchscreen, which previews Lesson 3's merger.",
          connects: "The character codes are Module 1 Chapter 3's numbering scheme, arriving at your fingertips. The keyboard is also Chapter 6's first example of a peripheral that wants a port — every device in this lesson plugs in or radios in somehow.",
        },
        {
          term: "The mouse and trackpad — movement to numbers",
          what: "The mouse (and its flat cousin, the trackpad) translates hand movement into position numbers: slides and taps become the machine's coordinates and clicks.",
          why: "Pointing is half of modern computing — everything on a screen is somewhere, and the pointing device is how you say there. Naming the mechanism ends the mystery of why the pointer sometimes jumps or drifts.",
          how: "The mouse watches the surface beneath it (a small sensor taking thousands of tiny pictures a second and comparing them); the trackpad watches your finger's electrical presence on its surface. Both translate what they sense into deltas — how far, which way — and the operating system moves the pointer accordingly. The click is a separate switch; the scroll is a separate report. Two honest daily notes: a confused mouse is usually a confused sensor (a dirty surface or a glossy one), and a jumpy trackpad is usually a damp or grazing palm — both are sensor problems, and knowing that points at the fix (a proper surface; a cleaner hand position).",
          where: "Every desk; every laptop's palm area; the settings pages where speed and button order can be tuned to the user's hands.",
          connects: "The pointer's position is itself numbers — which is why remote-control software can move your pointer from another city: it sends the same deltas. Movement becomes numbers at the gate, exactly as the model promises.",
        },
        {
          term: "The microphone and camera — the world itself, in numbers",
          what: "The microphone translates air pressure into numbers, sampled thousands of times per second; the camera translates light into numbers, one number per sensor dot. Together they carry the world — sound and sight — across the gate.",
          why: "These two translators changed what a computer is for: calls, voice messages, photographs, video. They are also the devices with privacy's sharpest edge — a live translator of the world deserves deliberate respect, which this lesson's last paragraph gives.",
          how: "The microphone's membrane moves with sound, and its movement is measured and recorded, thousands of measurements per second — a long list of numbers describing the shape of the sound wave (Module 1 Chapter 3's idea, in full production). The camera's grid of tiny sensors measures the light falling on each one — one number per dot, a photograph born as a grid of numbers before you ever see it. Both are, in the module's terms, pure gate work: nothing is understood at the gate, only translated; understanding (if any) is software's business on the other side.",
          where: "Every phone call and voice message; every photograph and video ever taken on any device; the call camera of every laptop lid.",
          connects: "The privacy note belongs to the whole module: a microphone or camera is a gate that can be opened from either side, so operating systems now ask permission and show indicators when they run — Chapter 1's manager, guarding the doors. The habit: let the machine ask, and notice when it says a door is open.",
        },
        {
          term: "The scanner and friends — paper and everything else",
          what: "The scanner translates paper into pixels: light passes over the page, the reflected light is measured dot by dot, and the page becomes an image of numbers. Around it stand the specialist gates — bar-code readers, card readers, game controllers, sensors of every kind.",
          why: "The specialist gates show the input principle in its purest form: any physical thing that can be measured can cross the gate. Meeting the principle once here makes every future device — fingerprint readers, temperature sensors, a car's wheel sensors — readable on sight as another translator.",
          how: "Run the rule over the family: the bar-code reader measures reflected stripes; the card reader measures a chip's or a stripe's stored numbers; the game controller measures buttons and joystick positions; the fingerprint reader measures the ridge pattern of a fingertip. Every one is a measurement becoming numbers crossing in. The sorting question from Module 2 Chapter 1 — which stage does it serve? — answers input for the whole family, and the deeper question — what does it translate? — names each member's specialty.",
          where: "The office scanner; the shop's till; the card terminal at every café; the console controllers of every household with children.",
          connects: "The scanner's output grid of numbers is exactly the camera's, which is Lesson 2's subject from the delivery side: grids of numbers becoming light again at the screen.",
        },
      ],
      figure: {
        file: "lit1_m2_ch5_fig1_gate.png",
        caption: "Figure 2.9 — The gate and the delivery: input devices on one side, output devices on the other, the machine between.",
        reading: [
          "Reading the picture: the left column (teal) is the gate — input: keyboard (words in), mouse and trackpad (clicks in), touchscreen (taps in), microphone (sound in), camera (light in), scanner (paper in). The centre is the machine — the clerk, the desk, the cabinet, the manager, all four chapters of this module in one box. The right column (orange) is the delivery — output: screen (pictures out), speakers (sound out), headphones (sound out, privately), printer (paper out), vibration (feel out).",
          "Read the arrows as the chapter's single rule: information crosses in at the gate and out at the door, and the device's name follows its direction. The touchscreen appears in both columns' story (taps in, pictures out) — the merger that Lesson 3 takes up fully.",
          "Use the picture as a sorting drill with anything in reach: point at a device — a games controller, an e-reader, a smart speaker — and say which column, and what it translates. The rule never fails, and the translation question names the device's specialty in one phrase.",
        ],
      },
      exercise: {
        title: "Exercise — Name the translator",
        task: "For each device, name what it translates (from what human-world thing, to what machine-side thing): (1) a keyboard; (2) a camera; (3) a microphone; (4) a trackpad; (5) a fingerprint reader; (6) a scanner. Then the reverse question: what device would translate (7) a handwritten signature's shape, and (8) the darkness of a room?",
        hint: "Every answer has the shape: this device translates X into numbers. For (7) and (8), ask what can measure the thing — a surface, a grid of sensors, or a single light sensor.",
        solution: [
          "1 — a keyboard translates key presses into character codes. 2 — a camera translates light into a grid of numbers, one per sensor dot. 3 — a microphone translates air pressure into a long list of sampled numbers. 4 — a trackpad translates finger movement and taps into position deltas and click reports. 5 — a fingerprint reader translates the ridge pattern of a fingertip into a pattern of numbers. 6 — a scanner translates a page's reflected light into a grid of pixels.",
          "7 — a signature's shape: a touchscreen or a drawing tablet (a surface measuring the pen's path, point by point — the same translation as the trackpad, made finer). 8 — a room's darkness: a light sensor (one number, measured continuously — the camera's translation, reduced to a single dot).",
          "Check yourself: every answer names a human-world thing and a numbers-side thing. If any answer says the device understands or recognises, re-read the gate's rule — nothing is understood at the gate; translation only. Understanding is software's business, on the other side.",
        ],
      },
    },
  ],
};
