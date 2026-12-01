// Course 1 (lit1) — Module 2 Chapter 3 content, part A.
// Chapter: "Understanding RAM and Memory" (Module 2 — Understanding
// Computer Hardware). Arithmetic in scripts/lit1_m2_math_check.py.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 2,
    module: "Module 2 — Understanding Computer Hardware",
    chapter: "Understanding RAM and Memory",
    coverTitle: "Understanding RAM and Memory",
    coverMeta: [
      "Module 2 — Understanding Computer Hardware · Chapter 3 of 6",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: M1 Ch4 (bench vs storeroom); M2 Ch1-2 (hardware map, the CPU)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 2, Chapter 3: Understanding RAM and memory · FDE Academy",
    intro: {
      para: "Chapter 2 walked one metre across the motherboard to stand beside the CPU. This chapter examines what stands there: the memory — RAM — the desk at which the clerk works. You have been using the desk picture since Module 1; now the picture gets its full, honest mechanics, its numbers, and its practical powers.",
      para2: "The chapter's first job is the one every computer course owes its learners: separating memory from storage completely, because confusing them is the most expensive vocabulary mistake in computing. The second job is explaining what RAM actually does all day — how programs come onto the desk, how the desk is shared, and what happens when it overflows. The third job is practical: reading memory numbers on specification sheets, recognising a crowded desk in real life, and knowing when buying more desk is the cheapest speed you will ever purchase.",
      para3: "Three lessons carry the work. Lesson 1 defines RAM precisely and walks the desk's day. Lesson 2 explains the overflow — the juggling that slows machines — with real arithmetic. Lesson 3 teaches the buying and living skills: how much desk a life needs, and how to keep the desk you have.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The memory vocabulary is short but treacherous — read the whole table twice, because the distinction between its first two rows is the chapter's entire reason for existing.",
    workedIntro: "The worked examples turn desk arithmetic into decisions: whether a machine's memory fits a life, what closing programs actually buys you, and the classic question — more memory or a faster processor?",
  },

  objectives: [
    "Say what RAM stands for, and define memory's four properties: fast, temporary, reachable at beat speed, cleared at power-off.",
    "Explain the difference between memory and storage in one breath, using the desk and the cabinet.",
    "Describe a program's journey from storage to memory at launch, and back at close.",
    "Explain what happens when the desk overflows: the manager's juggling, and why juggling feels like slowness.",
    "Do desk arithmetic: compare a machine's GB of RAM against the demands of real programs.",
    "Say how much memory ordinary lives need, and defend the answer.",
    "Diagnose a slow machine's memory limit, and name the free fix and the cheap upgrade.",
  ],

  familiar: {
    paras: [
      "Picture a cook in a small kitchen, mid-meal. On the counter — the working surface — sit the chopping board, the open recipe, three half-prepared vegetables, and two pans. That counter is the cook's working space: everything being worked on right now must fit on it. The pantry, by contrast, holds everything the household owns: shelves of ingredients, closed and kept, safe overnight.",
      "Nobody confuses a counter with a pantry in a real kitchen. The counter is small and precious and cleared after every meal; the pantry is large and permanent and organized for keeping. You carry one item at a time from pantry to counter when work begins, and you wipe the counter before bed. Two kinds of keeping, two places, two rules.",
      "The computer has exactly this kitchen. RAM — the memory — is the counter: the fast, temporary working space where the programs being used right now do their work. The drive — the storage — is the pantry: large, permanent, safe at power-off. The CPU is the cook, working at counter speed and walking to the pantry only when a new ingredient is needed. Every confusion, every slow evening, every wise upgrade in this chapter is kitchen logic — and you already own kitchen logic.",
    ],
    transition: "We begin with the part itself: what RAM is, and the four properties that make it unlike anything else in the machine.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — RAM: the desk, defined at last",
      paras: [
        "The desk picture has carried three chapters of this course on its back. Time to look at the desk itself: what RAM physically is, what its four defining properties mean, and how a program's day unfolds upon it.",
      ],
      concepts: [
        {
          term: "RAM — the letters and the part",
          what: "RAM stands for Random Access Memory. Physically it is a set of small stick-shaped boards that stand in slots on the motherboard close to the CPU — the desk, placed a hand-span from the worker.",
          why: "The name is unhelpful to beginners (random sounds careless), so the part hides behind its own letters. Naming the part and its place — sticks in slots beside the processor — gives the vocabulary a home, and the upgrade story of this chapter depends on that home being reachable in a desktop.",
          how: "Random access has a precise, boring, important meaning: any location of the memory can be reached directly, in the same tiny amount of time, without walking through the locations before it. Contrast a cassette tape, where reaching song five means winding past songs one to four — that is sequential access. RAM's any-order-in-the-same-time property is exactly what a working space needs: the cook grabs the salt from any shelf without rearranging the pantry first. That is the whole meaning of the word random here — not chaos, but equal-instant reach.",
          where: "The standing sticks in a desktop; the flattened, soldered chips in a laptop or phone; the broad desks of servers, where memory fills whole boards.",
          connects: "Chapter 2's geography lesson explained why the sticks stand close: the desk is reached at beat speed, billions of visits per second, and distance is destiny. This lesson gives the part its name and nature; Lesson 2 gives it its drama.",
        },
        {
          term: "The four properties — fast, working, temporary, shared",
          what: "Memory's defining properties: it is fast (reached at beat speed), it holds work in progress (not files), it is temporary (cleared at power-off), and it is shared (every running program occupies a stretch of it).",
          why: "These four properties, held together, are the complete antidote to the memory-versus-storage confusion — and each property answers a different everyday question, from why unsaved work dies to why closing programs helps.",
          how: "Take them in pairs. Fast and working: the desk exists so the clerk never waits — anything being worked on must be within instant reach, which is why programs are copied onto the desk to run (Chapter 2's launch story). Temporary and shared: the desk is cleared at power-off by design, and while the machine runs, every open program holds a stretch of desk — the browser a long stretch, the notes app a small one. From the four properties flow the two practical laws you will use for life: save early (the desk is temporary), and close what you do not use (the desk is shared and finite).",
          where: "The lost essay after a power cut — property three. The machine that calms down after closing twenty tabs — property four. The instant switch between open programs — property one.",
          connects: "Module 1 Chapter 4 drew this line first; this chapter's Lesson 2 gives it arithmetic and its full drama. The save habit belongs to Module 1's safety list; the close-what-you-do-not-use habit is born here.",
        },
        {
          term: "A program's day — launch, run, close",
          what: "A program's working day: at launch it is copied from the drive onto the desk; while running it occupies its stretch of desk; at close its stretch is released — and the drive's copy remains, which is why the program is still installed tomorrow.",
          why: "Beginners believe programs run from where they are installed. Seeing the copy-and-return journey explains three everyday mysteries at once: why launching takes a moment (the copying), why running programs slow each other (shared desk), and why closing and reopening often fixes a misbehaving app (a fresh copy on a cleared stretch).",
          how: "Walk the day with the kitchen. You choose a recipe (tap the icon). The manager (the operating system) copies the program's instructions and its working materials from the pantry to the counter (drive to memory) — launch takes exactly as long as this walk and the settling take. The cook works at counter speed (the CPU runs the program from the desk). At close, the counter is wiped for the next task — but the recipe book stays in the pantry. The file you saved during the day went to the pantry too; anything that stayed only on the counter is gone.",
          where: "Every app launch on every device; the still installed tomorrow fact of every program you have ever closed; the classic advice have you tried closing and reopening it, which is this whole journey compressed into a sentence.",
          connects: "This is Chapter 2's launch story revisited with the desk in close-up. It also sets up Lesson 2's question: what happens when the counter is too small for everything the household wants to cook at once?",
        },
      ],
      figure: {
        file: "lit1_m2_ch3_fig1_desk.png",
        caption: "Figure 2.5 — Two kinds of keeping: memory the desk, and storage the cabinet.",
        reading: [
          "Reading the picture: the left box (teal) is memory — RAM, the desk: it holds work in progress, is fast (reached at beat speed), is temporary (cleared at power-off), and comes in a handful of gigabytes. The right box (orange) is storage — the cabinet: it holds files (photos, songs, documents), is slower (walked to at task speed), is permanent (safe at power-off), and comes in hundreds of gigabytes to terabytes.",
          "The two arrows underneath are the whole relationship: SAVE walks work from desk to cabinet; OPEN walks files from cabinet to desk to be worked on. Every file you have ever saved or opened has travelled one of these two arrows.",
          "Use the picture as a two-second test for the rest of your life: whenever you hear the word memory, point left; whenever you hear storage, point right. If a sentence uses either word wrongly, you will feel the pointer twitch — and that twitch is this chapter installed permanently.",
        ],
      },
      exercise: {
        title: "Exercise — The four properties, applied",
        task: "Answer each situation in one sentence, naming the property (or properties) of memory that explains it: (1) A power cut erases your unsaved letter but not your saved photos. (2) Your machine feels instantly calmer after closing fifteen unused browser tabs. (3) Launching a big program takes a few seconds, but using it afterwards is instant. (4) A friend's phone with 128 GB of storage gets slow with many apps open, though it is nowhere near full.",
        hint: "Match each situation to: temporary, shared, the launch copy, and — for (4) — the difference between the desk's size and the cabinet's size.",
        solution: [
          "1 — temporary (cleared at power-off): the letter lived on the desk; the photos, saved, lived in the cabinet, which power does not touch.",
          "2 — shared and finite: fifteen tabs held fifteen stretches of desk; releasing them gives the rest room, and the juggling (Lesson 2's subject) stops.",
          "3 — the launch copy: the few seconds are the walk from drive to desk; afterwards the work is within instant reach — property one, fast.",
          "4 — desk size is not cabinet size: 128 GB is pantry; the phone's desk is a separate, much smaller number. Many open apps crowd the desk regardless of pantry fullness. (This is the exact confusion the chapter exists to cure — if you got it, you are immune for life.)",
        ],
      },
    },
  ],
};
