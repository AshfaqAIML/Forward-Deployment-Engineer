// Course 1 (lit1) — Module 2 Chapter 2 content, part A.
// Chapter: "The CPU: The Brain of the Computer" (Module 2 —
// Understanding Computer Hardware). Arithmetic in
// scripts/lit1_m2_math_check.py. No invented hardware statistics.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Understanding Computer Hardware",
    chapter: "The CPU: The Brain of the Computer",
    coverTitle: "The CPU",
    coverMeta: [
      "Module 2 — Understanding Computer Hardware · Chapter 2 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 1 (the clerk, the instruction cycle); M2 Ch1 (the hardware map)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 2, Chapter 2: The CPU, the brain of the computer · FDE Academy",
    intro: {
      para: "Module 1 introduced a character and kept him busy for five chapters: the clerk. The processor, we said, takes one tiny instruction at a time, works out what it means, does it, and repeats — billions of laps per second. Module 2 Chapter 1 named his home: a chip on the motherboard, inside the case. This chapter finally gives the clerk his full biography.",
      para2: "The biography has three parts. First, the chip itself: what the CPU physically is, what sits around it, and why it is called the brain. Second, the speed numbers: what GHz honestly measures, what a cycle honestly contains, and why the biggest number on the box is not the whole story. Third, the cores: what it means for a processor to have several workers inside one chip, and what that does and does not do for your daily work.",
      para3: "One honest promise before we begin: this chapter will not teach you to build or repair processors — that is engineering-school work, years away. It will make you the person in the room who understands what the shop, the advert, and the specification sheet are actually saying. That understanding is real, reachable today, and yours for the rest of your computing life.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The CPU vocabulary is the most quoted and least understood in all of computer shopping; after this table, you are on the understanding side of that gap.",
    workedIntro: "The worked examples do for the CPU what Module 1's did for bytes: turn label numbers into honest meaning. Each one shows every step and ends with the plain-language sentence the number actually deserves.",
  },

  objectives: [
    "Say what CPU stands for, and what the part physically is: a chip on the motherboard.",
    "Explain why the CPU is called the brain, and where the metaphor honestly stops.",
    "Describe the instruction cycle from memory: fetch, decode, execute — the clerk's endless routine.",
    "Read a speed figure like 2.5 GHz and say what it measures, and what it does not.",
    "Explain what a core is, and what several cores honestly change about daily work.",
    "Name the CPU's helpers: the socket, the memory beside it, the fan above it.",
    "Read a processor line on a specification sheet and translate it into plain words.",
  ],

  familiar: {
    paras: [
      "You have met the clerk twice already, so let us give him a face. Picture a worker at a desk in a busy office. Work arrives in a queue. The worker takes one sheet, reads it, does what it says, and moves to the next. That is the whole job. The worker is unimaginably fast — billions of sheets a second — and perfectly literal: whatever the sheet says, the worker does, even if the sheet is wrong.",
      "Now meet the physical worker. The CPU — the letters stand for Central Processing Unit — is a small rectangular chip, a square of dark material smaller than a biscuit, with hundreds of metal legs or contacts on its underside. It sits in a socket on the motherboard: a special seat with a locking bar, designed so the chip can be fitted firmly and, when the time comes, replaced. A metal cooler — fins and often a fan — presses down on top of it, because a worker doing billions of things a second gets genuinely hot.",
      "Why call it the brain? Because every instruction, everywhere in the machine, sooner or later passes through this one chip. The memory serves it; the drives feed it; the screen and speakers report its answers. The metaphor stops at one honest place, though — and Module 1 drew that line already: the brain does not think. It follows sheets. Everything you own that looks like computer intelligence is this obedient, unreasonably fast clerk, running lists written by people.",
    ],
    transition: "We begin the biography at the beginning: what the thing is, physically, and what surrounds it.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The chip and its neighbourhood",
      paras: [
        "Before the numbers and the cores, the plain physical facts: what you would see if you opened the case and looked. One chip, one socket, three helpers. This lesson walks that room slowly, because every later idea in the chapter attaches to something in it.",
      ],
      concepts: [
        {
          term: "The CPU chip — what you could actually see",
          what: "The CPU is a small, dark, roughly square chip with metal contacts on its underside, small enough to sit on a biscuit, holding billions of microscopic switches — Module 1 Chapter 3's binary world, packed onto one plaque.",
          why: "Beginners imagine the processor as a big mysterious engine; seeing its honest size and shape removes the awe and replaces it with respect for the right thing — the miniaturisation, not magic.",
          how: "Chapter 1 of this module walked the case: the motherboard is the foundation board, and the CPU is its most honoured resident, near the centre. The chip's contacts press into matching points of its socket, and the cooler — a metal block with fins, usually with a fan on top — clamps above. That is the whole visual story: a chip, a seat, a hat. What makes it remarkable is what you cannot see: the billions of switches inside, each switching on and off billions of times per second, running the fetch-decode-execute cycle you have known since Module 1 Chapter 3.",
          where: "One in every computer, phone, tablet, and console; by the thousand in servers; in miniature inside every embedded computer from washing machines to cars.",
          connects: "The switches are Module 1 Chapter 3's subject — you already know how they count and hold patterns. The cycle they run is the same chapter's instruction cycle. This chapter adds the parts around the chip and the numbers on its label.",
        },
        {
          term: "The socket and the cooler — the seat and the hat",
          what: "The socket is the CPU's permanent seat on the motherboard, with a locking mechanism that holds the chip's contacts firmly against the board's wires. The cooler is the metal-and-fan assembly that presses onto the chip's top and carries its heat away.",
          why: "Two humble parts explain two everyday facts: processors can be replaced (the socket makes that possible), and machines get loud when working hard (the fan speeds up as the chip heats). Knowing the parts turns the facts from mysteries into observations.",
          how: "The socket's kindness is its design: the chip fits in only one orientation, and the locking bar makes the connection firm without solder — which is exactly why a desktop processor upgrade is an afternoon's work and why repair shops can swap a failed chip. The cooler's job is continuous: electricity flowing through billions of switches produces heat, and a hot processor slows itself to survive — so the cooler is not an accessory but the chip's permission to run at full speed. When you hear a machine's fan rise during heavy work, you are hearing the cooler doing its job.",
          where: "The click of a socket bar and the hum of a fan: every desktop assembly video, every laptop under load, every games console during a long session.",
          connects: "Chapter 1 filed the fan as one of the six residents of the case; here you learn why it sits nearest the CPU. The socket returns in this chapter's practical section — it is what makes the processor the most replaceable of the three great internals in a desktop.",
        },
        {
          term: "The helpers around it — memory near, drive far",
          what: "Around the CPU stand its two information helpers: the memory (RAM) — the desk, close and fast — and, farther away, the drive — the cabinet, large and permanent.",
          why: "Distance is destiny inside a computer, a fact beginners never meet until a machine feels slow for no visible reason. The clerk works at desk speed and walks to the cabinet at cabinet speed, and the gap between those speeds is enormous.",
          how: "Module 1 established the desk and the cabinet; this chapter gives the arrangement its physical truth. On the motherboard, the memory sticks stand in slots close to the CPU — a short, fast reach away, engineered for speed. The drive connects through slower paths, because it holds vastly more and needs none of the immediacy. The result is the performance rule you will use for life: work kept on the desk is instant; work fetched from the cabinet pays a toll. Chapter 3 takes the desk, Chapter 4 the cabinet; here you only learn why they stand where they stand.",
          where: "The motherboard's geography in every machine: memory slots clustered near the processor socket, drive connectors at the board's edges.",
          connects: "This geography is Module 1 Chapter 3's memory-versus-storage lesson made physical. It also explains a mystery from Module 1 Chapter 5's shapes: why phones pack everything within millimetres — at that scale, every helper is close, and the design problem becomes heat and battery instead of reach.",
        },
      ],
      figure: {
        file: "lit1_m2_ch2_fig1_cpu.png",
        caption: "Figure 2.3 — The CPU at home: on the motherboard, in its socket, with its helpers and its cooler.",
        reading: [
          "Reading the picture: the great rounded rectangle is the motherboard — the foundation board, Chapter 1's first resident. On it, in orange, sits the CPU: the processor, the worker, in its socket (its permanent seat — the italic line under it). Below left, the memory (RAM): the desk beside the worker. Below right, the drive: the cabinet it fetches from. The grey arrows show the working relationships: the CPU reaches constantly to its desk, and farther to its cabinet.",
          "Two things the picture quietly teaches: the cooler is drawn as part of the CPU's story (the hat over the worker), and the helpers stand where speed needs them — the desk near, the cabinet far. Distance is destiny.",
          "Use the picture as a mental map for every later chapter of this module: Chapter 3 will zoom into the desk; Chapter 4 into the cabinet; Chapter 6 into the board's edges where the ports live. You are looking at the whole module's stage, with its main character marked in orange.",
        ],
      },
      exercise: {
        title: "Exercise — The room from memory",
        task: "Close the book. On paper, draw the motherboard room from memory: the foundation board, the CPU in its socket, the cooler above it, the memory beside it, the drive farther away. Label each part with its name and its job word (worker, hat, desk, cabinet). Then open the book and compare with Figure 2.3. What did you miss?",
        hint: "Five things to place: board, chip, socket (the seat), cooler (the hat), and the two helpers at their two distances. The labels want one job word each.",
        solution: [
          "A complete drawing places all six: the motherboard (foundation board) as the ground; the CPU (the worker) on it, in its socket (the seat); the cooler (the hat) above the CPU; the memory (the desk) close by; the drive (the cabinet) farther off.",
          "The most commonly missed items are the socket and the cooler — the two humble parts. If you missed one of them, you missed the part that makes replacement possible or the part that makes full speed possible: the two quiet heroes of the room.",
          "Check yourself: five or six placed and labelled earns full marks; a missing label counts as half a miss. Then, one step beyond the exercise: say aloud why the desk is near and the cabinet is far (reach and speed — the toll of distance). If you can say that sentence, the room is yours.",
        ],
      },
    },
  ],
};
