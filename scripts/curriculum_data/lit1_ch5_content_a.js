// Course 1 (lit1) — Chapter 5 content, part A.
// Chapter: "Different Types of Computers" (Module 1 — Getting to Know
// Computers). Module closing chapter. No invented hardware statistics:
// categories, roles and honest everyday comparisons only.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    chapter: "Different Types of Computers",
    coverTitle: "Different Types of Computers",
    coverMeta: [
      "Module 1 — Getting to Know Computers · Chapter 5 of 5 (module closing)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-4 (the four stages; why we use computers; the inside; the stages in detail)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Chapter 5: Different types of computers · FDE Academy",
    intro: {
      para: "You now know what a computer is, why people use them, how the inside works, and how the four stages flow. One question closes the module: what shapes does this machine come in? A tower under a desk, a slab in a pocket, a chip inside a washing machine, a hall of machines answering the world's searches — which of these is really a computer?",
      para2: "The module's answer, earned over four chapters, is that they all are. The four stages, the two halves, the literal clerk, the bench and the storeroom — every shape in this chapter runs exactly the same plan. What differs is size, power, and who the machine serves. Once you see that, a shop becomes a simple place: the labels describe shapes and numbers, and you already know what the words mean.",
      para3: "Three lessons close the module. Lesson 1 walks the four personal shapes — desktop, laptop, tablet, phone — and teaches choosing between them. Lesson 2 goes where the user cannot: servers and the hidden embedded computers that run the background of daily life. Lesson 3 ends the module properly: the whole of Module 1 in one revision-sized story, and a look ahead to what the next modules teach.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. This is the module's final glossary addition; the words here — desktop, laptop, tablet, server, embedded — are the everyday vocabulary of every technology conversation you will ever have.",
    workedIntro: "The worked examples are this module's most practical yet: choosing a first computer for a real family, sizing up a shared household machine, and tracing a single message across three types of computer in one second.",
  },

  objectives: [
    "Name the four personal computer shapes — desktop, laptop, tablet, phone — and describe each in stage terms.",
    "Explain the real trade-offs between the shapes: screen size, power, portability, repairability.",
    "Choose a suitable shape for a given person and purpose, and justify the choice in plain words.",
    "Explain what a server is, and why one machine serving many users changes nothing about the four stages.",
    "Name five everyday machines that contain embedded computers, and describe one in stage terms.",
    "Explain what the cloud honestly is: other people's servers, reached through the internet.",
    "Retell the whole of Module 1 — machine, reasons, inside, stages, shapes — in a few confident sentences.",
  ],

  familiar: {
    paras: [
      "Think about shoes. Nobody asks which shoe is best. A baker wants boots, a bride wants wedding shoes, a runner wants trainers, and a beach-goer wants sandals. Same foot, same purpose of protecting it — different shapes for different lives. Nobody expects one shoe to win all four situations, and nobody thinks sandals are failed boots.",
      "Computers are exactly the same. A desktop, a laptop, a tablet, and a phone are four shapes of one machine, built for different distances from your pocket and different weights of work. The desktop is the boot: sturdy, sits in one place, easiest to mend. The laptop is the trainer: carries its whole self anywhere. The tablet and phone are the sandals: light, always at hand, happiest with lighter loads.",
      "And just as a wardrobe usually holds more than one kind of shoe, a life usually holds more than one kind of computer — a phone for every day, something bigger for the heavy work, and hidden computers in every appliance, wearing no shoe shape at all. This chapter walks the whole shoe shop, calmly, with everything you have learned in your pocket.",
    ],
    transition: "We start with the four personal shapes — the ones you will be choosing between in shops for the rest of your life.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The four personal shapes",
      paras: [
        "Four shapes serve one person each: the desktop, the laptop, the tablet, and the phone. This lesson takes them one at a time, then teaches the choosing — because the shapes are not rivals, and the skill is matching shape to life.",
      ],
      concepts: [
        {
          term: "Desktop — the machine that stays",
          what: "A desktop is a computer built in separate parts that stay in one place: a case holding the processor, memory, and drive; its own screen; its own keyboard and mouse.",
          why: "Staying put is not a limitation — it is the design. Freed from batteries and thinness, a desktop's parts can be bigger, cooler, and cheaper for the same work, and each part can be replaced on its own when it fails.",
          how: "Run the stage test: keyboard and mouse are its input devices; the case holds the processor and memory (processing); the screen and speakers are output; the drive inside the case is storage. Nothing is miniaturised, so repairs are literally unscrew-and-swap — a memory upgrade or a new drive is an afternoon's work, where a phone would need a workshop.",
          where: "The family computer in the corner. The office machine that never travels. The serious student's desk. Anywhere the work is heavy and the worker comes to it.",
          connects: "The desktop shows the four stages most visibly of all the shapes — its parts are separate boxes you can point at, which makes it the best first machine to learn on and to teach with.",
        },
        {
          term: "Laptop — the whole computer that travels",
          what: "A laptop folds the entire computer into one slab: screen, keyboard, trackpad, processor, memory, drive, battery, hinged together.",
          why: "Most lives need computing in more than one place. The laptop answers with everything the desktop does, carried in a bag — at the cost of miniaturisation: smaller parts, a battery to manage, and harder repairs.",
          how: "The stage test again: keyboard and trackpad are input (built in, not separate); the processor and memory sit on a small board inside; the screen and speakers are output; the drive is inside the slab. The battery is the new fact — it makes the machine independent of the wall for some hours, and it ages, so an old laptop's working day shortens even when everything else is healthy.",
          where: "The student moving between home and class. The office taken home. The kitchen table becoming a study for an evening.",
          connects: "The laptop is the middle of every trade-off: more portable than a desktop, more powerful than a tablet, and it shows — it is the shape most people should probably own if they can own only one.",
        },
        {
          term: "Tablet — the light slab",
          what: "A tablet is a single glass slab with no physical keyboard: touch is its input, its screen is its output, and everything else hides behind the glass.",
          why: "Reading, watching, browsing, and drawing want a big light screen more than they want a keyboard. The tablet serves those hours comfortably with one hand or none.",
          how: "Stage test: the touchscreen serves input and output on one surface — Chapter 4's two devices sharing a body, made literal. A keyboard can be added as an accessory, which turns the tablet toward laptop work; without one, it stays a machine of consumption more than production. The battery lasts well precisely because the work is lighter.",
          where: "The recipe holder in the kitchen. The reader in bed. The child's drawing surface. The passenger's cinema.",
          connects: "The tablet shares its shape and its touch-first nature with the phone — the two are siblings, divided mainly by pocket and screen size, and by whether it is always with you.",
        },
        {
          term: "Phone — the always computer",
          what: "A phone is a full computer shaped for a pocket: touchscreen, camera, microphone, speakers, its own processor, memory, and drive, and a radio connection to the world's networks.",
          why: "For most people on Earth, the phone is the first and only computer. It is the shape that made computing universal — not by being the most capable, but by being always present.",
          how: "Stage test — it passes everything, visibly: touchscreen, camera, and microphone are input; its processor and memory do the processing; screen, speaker, and vibration are output; its drive keeps the photos for years. Chapter 1's promise holds in the smallest shape: four stages, two halves, one manager. The honest costs of smallness: the smallest screen for long work, the least repairability, and the strongest pull on attention (Chapter 2's sneakiest cost, concentrated).",
          where: "Everyone's pocket and bedside table. The farmer's market till. The family camera. The map, the torch, the alarm — a pocket of embedded jobs, all one computer.",
          connects: "The phone is the module's proof made physical: everything from Chapters 1-4 — stages, clerk, binary, bytes, bench, storeroom, limits — lives inside a slab you can hold. Small is not less; it is the same, shaped smaller.",
        },
        {
          term: "Choosing — the matching skill",
          what: "Choosing a shape means matching three questions to one person: what work (heavy or light), what distance (one desk or many places), and what hands (typing or touching).",
          why: "Shops present the choice as brands and numbers; the honest choice is shape-first. Get the shape right and almost any model serves; get it wrong and no number compensates.",
          how: "Ask in order. How heavy is the work — writing and spreadsheets want a keyboard and a big screen; browsing and video are happy on a slab. How far does it travel — a machine that never moves may as well be a desktop and gain its repair and price advantages; a machine that moves daily wants to be a laptop or smaller. What do the hands prefer — some people never adapt to touch typing on glass; others never want a mouse again. Then let Chapter 2's partnership frame the final check: which half of your life's work is this machine for?",
          where: "Every purchase decision, every gift decision, and every recommendation a friend will ever ask of you.",
          connects: "This is the module's capstone judgement — the four-stage model, the reasons, and the limits, all answering one practical question. The worked examples run it on real families.",
        },
      ],
      figure: {
        file: "lit1_ch5_fig1_shapes.png",
        caption: "Figure 5.1 — Four shapes, the same four stages inside each.",
        reading: [
          "Reading the picture left to right: DESKTOP (separate screen, keyboard, case — sits in one place, biggest parts, easiest to repair); LAPTOP (screen and keyboard hinged together — carried in a bag, full computer in one slab); TABLET (one glass slab, touch only — light, handheld, bigger screen than a phone); PHONE (pocket slab, touch only — always with you, smallest screen, first computer of most people).",
          "Under each shape, the small italic line reads input — processing — output — storage: the same four stages in every column. That line is the figure's whole point. The shapes differ in size and role; the stages do not differ at all.",
          "Use the figure as a mirror before a purchase: point at the column that matches your work, your travel, and your hands — then shop inside that column, where the numbers on labels simply decide which example of the right shape you bring home.",
        ],
      },
      exercise: {
        title: "Exercise — Recommend for three real people",
        task: "For each person, choose a shape (desktop, laptop, tablet, or phone) and defend it in two sentences using this lesson's three questions — work, distance, hands: (1) a writer finishing a novel at one desk at home; (2) a student taking notes in classes all day and writing essays at night; (3) a grandparent who mainly wants video calls, photos of grandchildren, and news, and has never typed.",
        hint: "Ask the three questions in order for each person. Watch for the trap in (2): two needs, one machine — which shape covers both?",
        solution: [
          "The writer: a desktop. The work never travels (distance: one desk), the work is heavy and daily (a real keyboard and a big screen), and long typing wants proper keys. Two sentences naming work, distance, and hands earn full credit.",
          "The student: a laptop. The machine must travel between home and classes all day (distance decides), while still carrying keyboard work (essays) and light reading (touch would not cover the essays). The laptop is the middle shape that covers both halves of the day.",
          "The grandparent: a tablet (with a stand) or a large phone. The work is light — calls, photos, news — the hands have never typed, so touch is not a loss but a relief, and the machine stays home (a tablet's bigger screen serves ageing eyes well). The essential sentence is the one about hands: for this person, touch is the welcoming door, not the obstacle.",
          "Check yourself: every recommendation names at least two of the three questions. A choice defended by brand, price, or megabytes alone has not yet learned the lesson.",
        ],
      },
    },
  ],
};
