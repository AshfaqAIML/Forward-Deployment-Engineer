// Course 1 (lit1) — Module 3 Chapter 3 content, part A.
// Chapter: "What Is an Operating System?" (Module 3 — Understanding
// Software). Chapter 3 of 5.
// Arithmetic in scripts/lit1_m3_math_check.py.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Understanding Software",
    chapter: "What Is an Operating System?",
    coverTitle: "What Is an Operating System?",
    coverMeta: [
      "Module 3 — Understanding Software · Chapter 3 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 2's household and five duties; Module 2's machine",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 3, Chapter 3: What is an operating system? · FDE Academy",
    intro: {
      para: "Chapter 2 introduced the household and named its head: the operating system, with five duties — wake, share, catalogue, guard, deliver — kept as a preview. This chapter gives the manager its own promised study. Each duty is examined in full, the manager's faces (the things you actually see and touch) are named one by one, and the whole idea is carried across machines — to the phone in your pocket and the chip in the washing machine.",
      para2: "The chapter's promise is practical. After it, the first minute of a morning (the boot), the feeling of a crowded afternoon (the worker's slices), the mystery of a lost file (the catalogue's tree), the 'are you sure?' password question (the guard's gate), and every settings screen you will ever meet become readable — not as magic, but as a manager you know by name doing a job you can list.",
      para3: "Three lessons carry the chapter. Lesson 1 examines the manager's job: the definition made precise (the exclusive rights and the platform), then wake, share, and deliver, each taken apart. Lesson 2 walks the manager's faces: the desktop and windows and taskbar, the folder tree and paths, the settings rulebook, and the guard's daily arrangements — accounts, permissions, and the admin question. Lesson 3 carries the idea across machines and closes the manager's arc, setting up Chapter 4's two real households.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The manager's duties and faces — boot, slices, the front desk, the tree, the path, the guard's gate — are the working vocabulary of Chapter 4 (two real operating systems) and Chapter 5 (the guests' life-cycle).",
    workedIntro: "The worked examples make the manager's job visible: the boot told slowly, step by owned step; a crowded afternoon diagnosed with the desk's arithmetic; and a lost file found through the catalogue's tree — the index read as an address.",
  },

  objectives: [
    "Define the operating system in both of its faces: the holder of the exclusive rights (desk, worker, parts) and the platform (the set of promises apps are written against).",
    "Narrate the boot in order — self-check, the OS copies itself from keeper to desk, drivers greet the parts, the face is drawn, the front desk opens — and say why the first minute belongs to the household.",
    "Explain multitasking as time-slices: the worker's attention split many times a second, the desk handed to the active apps — and read a crowded afternoon with the desk's arithmetic.",
    "List the front desk's services — files, screen, network, sound, time — and say why every app request passes it, and what the household may refuse.",
    "Name the manager's faces and say whose each is: the desktop and taskbar (the household's), the window's content (the app's), icons (the catalogue's handles).",
    "Read and write a file's path as an address, from the keeper's root through the folders to the file — and use the search box as the catalogue's own index.",
    "Walk the guard's four daily arrangements — lock screen, user accounts, the admin question, the guard utility — and say why the owner's password is asked exactly when house-changing work begins.",
  ],

  familiar: {
    paras: [
      "Return to the hotel of Chapter 2 — but this time, follow the manager for one whole day. The alarm rings at five: the manager walks the building before any guest is awake — checking the boiler, the lifts, the kitchen (the self-check); opening the office and taking out the day's book (the OS copying itself to the desk); greeting each department head as they arrive (the drivers greeting the parts); switching on the lobby lights and the front desk sign (the face drawn, the desk open).",
      "Then the working day: the manager never sits. Rooms are allocated and reallocated hour by hour as parties arrive and leave (the desk handed out); every guest request — a towel, a taxi, a wake-up call — passes the front desk, which grants, queues, or politely refuses (deliver, with the right to refuse); and the security desk watches the doors all day, asking for the master key only when something house-changing is about to happen (the guard, and the admin question). At midnight the day's book is written back, the doors are checked, the lights go down (everything saved, the house closed) — and at five the round begins again.",
      "Notice what the manager never does: carry the guests' luggage, write the guests' novels, or give a single party's presentation. The guests' purposes are theirs; the building's running is the manager's. One manager, one building, all day, every day — and every hotel you have ever visited ran on exactly this arrangement. Your computer runs on nothing else.",
    ],
    transition: "We begin where the manager begins: with the job description, precisely worded, and the waking of the house.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The manager's job, examined",
      paras: [
        "Chapter 2 listed the five duties in a paragraph; this lesson takes the three that run all day — wake, share, deliver — and examines each as its own idea. (Catalogue and guard get their own lesson, with the faces they wear.) The definition comes first, made precise in two faces, because everything later in the module hangs on it.",
      ],
      concepts: [
        {
          term: "The definition, made precise — the rights and the platform",
          what: "An operating system is one program with two faces. The rights face: the one program holding the machine's exclusive rights — only it hands out desk space, only it slices the worker's time, only it speaks to the parts through drivers. The platform face: the set of promises apps are written against — files that open, screens that draw, networks that send, sounds that play, all delivered by the household when asked.",
          why: "Chapter 1 met the touch test for hardware; Chapter 2 met the service question for software's families; this is the precision that finishes the set. The two faces answer the two questions beginners actually ask. 'What is the OS allowed to do that my apps are not?' — the rights face. 'Why does an app written for Windows not run on my phone?' — the platform face: the app was written against another household's promises (Chapter 2's compatibility, now explained at its root).",
          how: "Hold both faces with one sentence each, and test them. Rights: no guest may hand out desk space, slice the worker, or talk to a part — those powers are the household's alone, which is why a misbehaving app can be stopped by something it cannot outvote (Chapter 2's discipline, grounded). Platform: an app is written as a list of requests to the front desk — open this file, draw this window, send this — and the household's job is to keep its promises; the app's programmers never met your printer and never will (Chapter 2's translators, standing behind every promise). The test questions: 'who owns the desk?' (the household) and 'what do apps trust?' (the promises). A learner with both answers can place every screen, every settings page, and every support conversation they will ever meet.",
          where: "Every machine, every purchase decision, every 'will this run on mine?' question — the two faces are the working definition for all of it.",
          connects: "Chapter 2 named the OS head of household and gave the five duties as a preview; this chapter's two faces are that preview's precision. Chapter 4 walks two real operating systems as two platforms — two sets of promises, same rights — and Chapter 5's installing ceremony is a guest being registered against a platform.",
        },
        {
          term: "Wake, in full — the boot, step by step",
          what: "Booting is the machine's waking routine: power arrives, the parts check themselves, the operating system is copied from keeper to desk, the drivers greet their parts, the sign-on face is drawn, and the front desk opens for guests. Five steps, in order, every morning — and the order is the layers picture in motion.",
          why: "The boot is the beginner's biggest unexplained minute: the machine is on, the screen is alive, and nothing can be clicked for a while. Knowing the steps removes the mystery and teaches two habits that pay for years: patience during the first minute (the household is dressing for work; clicking early adds requests to a queue that is still forming) and the honest diagnosis of slow mornings (an ageing keeper, not an impatient machine — the solid-state note below).",
          how: "Walk the five steps with their owners. Power: the feeder and fans start (Module 2's quiet services). Self-check: the parts report ready — a routine the machine runs on itself before any program is in charge. The copy: the OS is itself a program saved on the keeper; waking means copying it to the desk, because the desk is where running happens (Chapter 1's rule). The greeting: each driver shakes hands with its part — screen, keyboard, wifi radio — and the household learns who is present (a part that fails to greet is the 'device not found' of support calls). The face and the desk: the sign-on screen appears — the household's own face — and once you sign in, the front desk opens and the first guests may be seated (only the ones you have asked to auto-open — Chapter 2's startup note). Two honest notes: a sleep-wake is a lighter routine (the household never fully left the desk — the phone's instant wake is this); and the boot's length follows the keeper's kind more than the household's name — a solid-state keeper wakes a machine in seconds where a spinning-platter keeper takes its time (Module 2 Chapter 4's two keepers, felt).",
          where: "Every power-on of every machine — laptop, phone (the full boot after a power-off, not a pocket-wake), console, till.",
          connects: "Chapter 2's worked example narrated the morning startup; this concept supplies the mechanism, step by step. Chapter 4 compares two real households' boots (same steps, different names); Module 2's keeper kinds explain the speed honest learners notice first.",
        },
        {
          term: "Share, in full — the worker's day, sliced",
          what: "Multitasking is the household's juggling made exact: the worker's attention is split into time-slices — many thousands every second — and the desk is handed to whichever apps are running, with the active ones favoured. No app gets the whole worker; every running app gets turns; the household keeps the clock.",
          why: "This is the mechanism behind three everyday mysteries at once: why music keeps playing while you browse (the slices are far quicker than ears), why a machine with room left on the desk still feels slow (the crowding is in the worker's attention, not the shelves), and why closing apps and restarting genuinely help (fewer seated guests, more slices each; a reset clears tangled queues — Chapter 2's three moves, now with their clock).",
          how: "Picture the worker as a desk clerk serving one customer at a time, but so fast that a hundred customers each feel served continuously: switch, serve, switch, serve — the household's priority list deciding who goes next, and the front app (the one you are touching) moving to the front of that list. Then read the desk's side of the arrangement: every running app holds working space on the desk — materials in use, not saved files — so the desk fills with guests, not with storage. The arithmetic a careful reader runs: an 8,000 MB desk (Module 2's example 8 GB, in MB), ten apps averaging 300 MB of working materials, is 10 × 300 = 3,000 MB used with 8,000 − 3,000 = 5,000 MB spare — room on the desk, and the machine may still feel slow, because the feeling is slices, not shelves. The honest habits follow: close what is done (the taskbar census — is it still needed?), keep the startup list short (Chapter 2's auto-open guests take slices from the first minute), and when the afternoon tangles, restart the house (the reset move — every guest out, the queues cleared, a clean clock).",
          where: "Every multi-app moment of every day: music while browsing while messaging; every 'why is it slow?' afternoon; every restart that cured what felt broken.",
          connects: "Chapter 1's crowd concept becomes a clock; Chapter 2's throttle-clear-reset discipline gets its mechanism; Module 2's worker and desk are the two shared resources being split. The crowded-desk arithmetic is this chapter's second worked example, walked with a real afternoon.",
        },
        {
          term: "Deliver, in full — the front desk's menu",
          what: "Every request an app makes passes one place: the household's front desk, whose menu holds the machine's services — open and save files, draw windows and pictures on the screen, send and receive on the network, play sounds, ask the time, offer the picker doors (choosing files, printing pages). The app asks by name; the household serves — or refuses.",
          why: "The front desk is the single design decision that makes software possible: apps are written against promises, not against parts (Chapter 2's platform face, working). It is also the guard's checkpoint: a desk that sees every request is a desk that can check every request — which is what 'the app asks; the household decides' means in practice, and why the household can refuse what a guest should not have.",
          how: "Read the menu as an app would use it. Open and save: the app never touches the keeper — it asks the household for a file, and the household reads or writes (the save handshake of Chapter 2's exercise, now seen from the desk's side). Draw: an app's window and everything in it is drawn by the household, on the app's behalf, inside a frame the household owns (Lesson 2's faces). Network: an app asks the household to send and receive — the corridors are the household's to drive (Module 2's corridors, staffed). Sound and time: small services on the same desk. Refusals happen: a guest asking for another person's shelves is refused (the accounts walls of Lesson 2); a guest asking to change the house is asked the admin question first; a guest that asks too often may be throttled (Chapter 2's discipline, enforced here). The sentence to keep: the app asks by name, and the household decides — that is the platform's whole shape.",
          where: "Every click, save, note, and pixel — Chapter 2's handshake is this desk, seen in motion; there is no other way in.",
          connects: "Chapter 2's deliver duty becomes the platform's working face; Lesson 2's guard arrangements are this desk's refusal policy; Chapter 4's 'written for a household' means written against that household's menu; the course's later programming modules will meet this desk from the writer's side.",
        },
      ],
      figure: {
        file: "lit1_m3_ch3_fig1_day.png",
        caption: "Figure 3.5 — The manager's day: the boot's five steps, the working day's three running duties, and the close — one manager, all day, every day.",
        reading: [
          "Reading the picture left to right: the boot (wake) in five numbered steps — self-check, the OS copies itself keeper to desk, drivers greet the parts, the face is drawn, the front desk opens. Then the working day, where three duties run continuously: share (the worker sliced, the desk handed out), deliver (the front desk's menu), guard (the gates watched all day). Then the close (sleep): guests to bed, everything saved, parts powered down.",
          "Notice the order of the morning: household first, guests later — the layers picture of Chapter 2 played out in time. No guest can be seated before the front desk opens, which is why the first minute is never yours, and why clicking early only queues requests behind the house's own dressing.",
          "Use the picture as a narration drill: cover it and tell the day aloud — the five morning steps by name, the three running duties, the three closing acts. The day told correctly, without the book, is Lesson 1's certificate.",
        ],
      },
      exercise: {
        title: "Exercise — Narrate the boot, name the owners",
        task: "From memory, narrate your machine's boot from the power button to the moment your first app opens — every step in order, with its owner named (which part does it? the household? you?). Then answer: what would change if the keeper held a spinning platter instead of a solid-state chip, and why does the machine's first minute feel slower than its second?",
        hint: "Five morning steps from the figure: power, self-check, the copy (keeper to desk), the greeting (drivers and parts), the face and the desk. Owners: the quiet services, the parts themselves, the OS, the drivers, the household, then you at sign-on. The keeper's kind changes the copy's speed.",
        solution: [
          "The narration: power arrives (the feeder and fans — Module 2's quiet services); the parts check themselves and report ready (the self-check — no program in charge yet); the operating system copies itself from keeper to desk (the copy — because running happens on the desk); the drivers greet their parts (the greeting — the household learns who is present); the sign-on face is drawn (the household's own face); you sign in; the front desk opens and your first guests are seated (only those you asked to auto-open).",
          "The keeper's kind: a solid-state keeper copies faster than a spinning-platter keeper (no platter to spin up, no head to travel — Module 2 Chapter 4's two keepers), so the boot is seconds shorter. The machine's first minute feels slower than its second because the whole household is still being copied and the drivers are still greeting — the queue that will serve you is itself still forming.",
          "Full marks name all five steps in order with owners, and answer both follow-ups in the chapter's vocabulary. The boot narrated correctly is the manager's day, begun — Lesson 1's whole content in one breath.",
        ],
      },
    },
  ],
};
