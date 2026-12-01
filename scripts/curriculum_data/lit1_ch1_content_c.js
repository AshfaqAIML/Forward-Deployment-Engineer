// Course 1 (lit1) — Chapter 1 textbook content, part C: the chapter-level
// PROMPT-4 sections — terminology, worked examples, visual learning,
// practical application, common mistakes, guided practice, independent
// exercises (beginner/intermediate/challenging, answers separate at the end
// of this object), revision summary, engineering connection.

module.exports = {

  terminology: [
    ["computer", "a machine that takes information in, works on it following stored instructions, and gives results out, remembering what it needs to"],
    ["input", "information that goes into a computer, such as a key press or a click"],
    ["processing", "the work a computer does on information: comparing, adding, sorting, copying, deciding"],
    ["output", "information that comes out of a computer, such as a letter on the screen or a printed page"],
    ["storage", "keeping information safely so it survives when the power is off"],
    ["hardware", "the physical parts of a computer — the parts you can touch"],
    ["software", "the sets of instructions that tell the hardware what to do; you cannot touch software"],
    ["program", "one complete set of instructions, like a recipe for the processor to follow"],
    ["application (app)", "a program built for one job a person wants done, such as browsing the web or sending email"],
    ["processor (CPU)", "the hardware part that carries out instructions, one at a time, extremely fast; the clerk of the machine (CPU stands for central processing unit)"],
    ["memory (RAM)", "the computer's temporary working space — the clerk's desk — which is cleared when the power goes off (RAM stands for random access memory)"],
    ["storage drive", "the hardware part that keeps files permanently — the filing cabinet"],
    ["file", "a named container of information kept in storage, such as one photo or one document"],
    ["operating system (OS)", "the main program that manages the whole machine: the desk, the cabinet, the devices, and all other programs"],
    ["booting", "starting a computer: the operating system wakes up, checks the parts, and gets the desk ready"],
    ["embedded computer", "a small computer hidden inside another machine, such as a washing machine or a till, doing one fixed job"],
    ["literal", "doing exactly what the instructions say, never what was meant — the key property of computers"],
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Tracing a keypress through the four stages",
      setup: "You open a notes app and press the letter A once. One letter appears on the screen. Trace this single action through all four stages.",
      steps: [
        "Stage 1, input. Your finger presses the A key. The keyboard notices the press and sends a signal into the machine. That signal is the input — the letter A has entered the computer as information.",
        "Stage 2, processing. The processor picks up the signal and follows the instructions of the notes app: which letter is this, where does it go, what should appear? These are tiny steps, but there are several of them, and the processor runs through all of them in a fraction of a blink.",
        "Stage 3, output. The screen receives instructions to light up small dots in the shape of A, right after the cursor. You see the letter. The machine has answered you.",
        "Stage 4, storage. Two things may be stored. The notes app may save your note (that is why it is still there tomorrow), and the app itself was already stored on the drive — that is how it was available to open at all.",
        "Verify the trace: walk it backwards. Letter on screen (output) came from work done by the processor (processing) on the key signal (input), and both the app and your note live on the drive (storage). All four stages accounted for, each with its own hardware.",
      ],
    },
    {
      title: "Worked example 2 — Sorting a mixed desk of ten things",
      setup: "A friend hands you ten things from their desk and asks which are hardware and which are software: a mouse, a browser, the CPU, a song file, a printer, the operating system, a screen, a photo editing app, a keyboard, and a music player program.",
      steps: [
        "Use the one-question test on each: can you physically touch it? Run each item through the question out loud — speaking it makes the pattern stick.",
        "Mouse: you hold it — hardware. Browser: a program that shows websites — software. CPU: a physical chip — hardware. Song file: stored information, not a physical object — software (the disc holding it would be hardware).",
        "Printer: you lift it — hardware. Operating system: the manager program — software. Screen: you tap it — hardware. Photo editing app: a program — software.",
        "Keyboard: you type on it — hardware. Music player program: a program — software.",
        "Count and verify: five hardware (mouse, CPU, printer, screen, keyboard) and five software (browser, song file, operating system, photo editing app, music player program). Ten items, all sorted, none argued both ways — and notice that every software item lives in a file somewhere.",
      ],
    },
    {
      title: "Worked example 3 — Finding the operating system on three devices",
      setup: "You want to name the operating system on a Windows laptop, an iPhone, and a smart television — three very different machines.",
      steps: [
        "Windows laptop: open the Start menu, type about your PC, press Enter. Under Windows specification you find the name and version — for example Windows 11. Write it down.",
        "iPhone: open Settings, then General, then About. Two lines give you the answer: the software version, for example iOS 18.",
        "Smart television: the system name usually hides in a settings menu with a name like System, About, or Device. It varies by maker; if the manual or the settings search mentions the software version, that is the operating system doing its four jobs quietly.",
        "Verify what you learned: all three machines have one, all three show it somewhere in settings, and on all three it is software — even on the television, where it feels like the machine itself. Same manager, different hotels.",
      ],
    },
  ],

  visualLearning: {
    intro: "This chapter uses three pictures. Each one was designed to be read, not just glanced at — every label is explained below, and reading them slowly is part of the lesson. Keep them in mind later: the four-stage picture returns in Chapter 4 (the stages in full detail), the two-halves picture returns whenever a problem needs the which-half question, and the layers picture returns when, in a later module, you type instructions that travel down through the same layers.",
    figures: [
      { number: "Figure 1.1", ref: "Lesson 1", note: "The four stages. INPUT (keyboard, mouse, trackpad) → PROCESSING (the processor) → OUTPUT (screen, printer, speakers), with STORAGE below (the drive), joined by save and load arrows. Every arrow is a journey information takes." },
      { number: "Figure 1.2", ref: "Lesson 2", note: "The two halves. Hardware on the left (screen, keyboard, mouse or trackpad, processor, memory, storage) and software on the right (operating system, browser, email app, music player, games, photo editor). The operating system sits under software — it is a program." },
      { number: "Figure 1.3", ref: "Lesson 3", note: "The layers. You → applications → operating system → hardware, with wishes travelling down the left and results travelling up the right. No layer is ever skipped." },
    ],
    tables: [
      "Two tables support this chapter. Table 1 (below, in Guided practice) lets you record your own four-stage trace of any action. Table 2 (in Independent exercises) is the answer grid for the sorting task. Tables are used in this course exactly the way engineers use them: to make thinking tidy enough to check.",
    ],
  },

  practicalApplication: [
    "Buying wisely: advertisements talk about processors, memory, and storage in numbers. After this chapter you know what is being sold: a faster clerk, a bigger desk, a bigger cabinet. Chapter 4 turns the numbers into practical judgement.",
    "Describing problems: a broken machine is much easier to fix when you can say the keyboard does not respond (hardware, input stage) rather than it is broken. Support staff, shop assistants, and engineers all work faster with a named stage.",
    "Choosing where to work: knowing that a phone is a full computer — same four stages, same two halves, same manager — tells you a phone can honestly be a work machine for many jobs, with a smaller screen as the main trade-off.",
    "Understanding the news: stories about chips, operating system updates, and app stores are all stories about the parts you met this week. The vocabulary you learned is the vocabulary the technology world actually uses.",
    "Everyday machines: the till, the ATM, the microwave, and the lift all run the four stages with one fixed job. You can now explain to a child why the microwave remembers its clock but not your unfinished settings — and checking that explanation is a good way to test your own understanding.",
  ],

  commonMistakes: [
    { mistake: "Thinking the screen is the computer.", why: "The screen is one output device. The computer is the whole partnership: processor, memory, storage, and the software running on it. People who equate screen and computer are confused the day a machine works fine but its screen is dark.", fix: "Say it correctly once a day for a week: the screen shows output; the computer is the whole machine. The habit costs nothing and prevents real confusion later, especially in Chapter 5, when computers without screens (servers) appear." },
    { mistake: "Mixing up memory and storage.", why: "Both store things, so beginners use the words interchangeably — then meet sentences like close some programs to free up memory and cannot place them. Memory is the temporary desk, cleared at power-off; storage is the permanent cabinet, safe at power-off.", fix: "Use the clerk picture strictly: the desk is RAM, the cabinet is the drive. When you read memory, picture the desk. Chapter 4 gives this pair a full treatment with numbers — for now, never call the desk a cabinet." },
    { mistake: "Believing the computer understands you.", why: "It feels like understanding, so beginners get frustrated when the machine does something silly. But there is no understanding — only fast, literal instruction-following. The letter you get is the letter you typed.", fix: "Expect literalness. When something surprising happens, ask what instruction the machine actually followed — not what it should have known. This single habit prevents more frustration than any other in this course, and it is the seed of professional debugging." },
    { mistake: "Calling every box on the screen an app and every app the system.", why: "When everything is just the computer, you cannot describe problems or choose actions. The operating system and the applications are different software with different jobs, and the difference has practical consequences in the practical module (you manage apps; you update the system).", fix: "Practise the layers picture: the manager (OS) versus the guests (apps). Use both words for a week and the distinction becomes permanent." },
    { mistake: "Treating a phone as not-a-real-computer.", why: "Size misleads. Beginners who believe real work needs a real computer postpone learning on the device they actually own.", fix: "Test it against the model: a phone has input (touchscreen), processing (a processor), output (screen and speaker), storage (its drive), hardware, software, and an operating system with the same four jobs. It passes every test — it is a computer, and it is yours." },
  ],

  guidedPractice: [
    {
      title: "Activity 1 — Trace your own action (10 minutes)",
      text: "Choose any one action you did on a machine today — sending a message, taking a photo, tapping a song. Fill in the four rows of Table 1 below with your action. The first row is started for you as a pattern.",
      tableNote: "Table 1 — Your four-stage trace",
      headers: ["Stage", "What happened (your words)", "The hardware involved"],
      exampleRow: ["Input", "I tapped the play button on a song", "The touchscreen"],
    },
    {
      title: "Activity 2 — The naming walk (5 minutes)",
      text: "Walk to the machine you use most. Point at, and say out loud, one input device, one output device, and the part that is the cabinet (storage). Saying it out loud is not silly — it is how the vocabulary moves from the page into your mouth, and engineers call the same practice rubber-ducking.",
    },
    {
      title: "Activity 3 — The hidden-computer hunt (10 minutes)",
      text: "Find three embedded computers in your home or on your street. For each, name its input, its output, and one thing it remembers. The microwave is a fine first one; a lift is excellent if you have one. This is the four-stage model leaving the desk and entering the world.",
    },
  ],

  exercises: {
    intro: "Try every exercise before looking at any answer. The attempt — not the answer — is where the learning happens. Answers to all nine questions are collected in the Answer Key section at the very end of this chapter, deliberately kept separate so your eyes cannot accidentally read them first.",
    beginner: [
      { q: "B1. Name the four stages every computer follows, in order.", hint: "Figure 1.1 shows them; the first letter of each spells a pattern you can remember: I-P-O-S." },
      { q: "B2. Is a mouse hardware or software? Give one reason.", hint: "The one-question test: can you touch it?" },
      { q: "B3. What does output mean? Give one example from your own day.", hint: "Output is the machine answering you." },
    ],
    intermediate: [
      { q: "I1. Your friend says: My computer forgot my homework! Using the words memory and storage, explain what most likely happened.", hint: "One of the two is temporary. Which one, and what does that mean for unsaved work?" },
      { q: "I2. A washing machine is a computer. Name its input, its processing, its output, and one thing it stores.", hint: "The dial and the door switch go in; the drum and the beep come out; the chosen program is remembered." },
      { q: "I3. Why does a computer need an operating system? Why can applications not do the job themselves?", hint: "Think of the hotel: what would happen if every guest had to know the hotel's plumbing personally?" },
    ],
    challenging: [
      { q: "C1. A screen stays black, but the machine was working an hour ago. Using the two halves, name the two possible kinds of problem, and one question you could ask to help decide between them.", hint: "One possibility lives in each half. A question about sounds, lights, or another screen can separate them." },
      { q: "C2. Autocorrect changed your correctly-typed name to another word. Using fast and literal, explain exactly what happened — and why blaming the computer's understanding is wrong.", hint: "Somewhere there is an instruction that says: when you see this pattern, replace it. The machine followed it." },
      { q: "C3. A phone and a washing machine are both computers. Give two things they share and one clear difference.", hint: "The four stages and the literal clerk are shared. The difference is the program: one is fixed, one is chosen and changed by its user." },
    ],
  },

  revision: [
    "The four stages: input (in), processing (work), output (out), storage (remember). Every computer, from a till to a supercomputer, runs this circle all day.",
    "Hardware is the half you can touch; software is the instructions you cannot. They need each other: software gives the orders, hardware follows them.",
    "The processor is the clerk: one instruction at a time, billions per second. Memory is its desk (cleared at power-off); storage is the filing cabinet (safe at power-off).",
    "The operating system is the manager program: the desk, the cabinet, the devices, and the programs. Applications are guests that ask the manager for everything.",
    "A computer is fast and literal. It does what the instructions say, not what you mean. This one idea explains most surprises and is the heart of later debugging.",
    "Phones are computers. Washing machines are computers. The model does not care about size or price — four stages, two halves, one manager, always.",
    "Before moving to Chapter 2, check yourself without notes: name the four stages, sort any object into hardware or software with a reason, and say the four jobs of the operating system. If any of those three is shaky, re-read that lesson tonight — Chapter 2 builds directly on all of them.",
    "Coming next in this module: Chapter 2 asks why we use computers at all — the four big reasons, and the partnership that keeps the human half human.",
  ],

  engineeringConnection: [
    "Programming: a program is a recipe, and the processor follows it literally. When your code has a bug, the computer did what you wrote, not what you meant — the exact idea you met in Lesson 1. Every programming course in this academy stands on this chapter's vocabulary: input, output, processing, storage.",
    "Data work: data is information, and every data question is a four-stage question. Where does the data come from (input)? What is done to it (processing)? Where does it go (output)? Where is it kept (storage)? Later in this course you will build your first table on exactly these words.",
    "Artificial intelligence: an AI system is software following instructions so long and so layered that the results can surprise its own makers. But the machine underneath is still the literal clerk you met this week. Understanding AI starts with understanding that the surprise lives in the instructions, not in a mind.",
    "FDE work (Forward Deployed Engineering): our name for engineers who install and adapt software solutions at customer sites. On day one at a customer site, an FDE hears a screen is black or the till is slow, and asks exactly this chapter's questions: which stage, which half, which layer. The four-stage model is not exam knowledge — it is the shared language of every technical team you will ever join.",
    "Your next steps in this school: Chapter 2 asks why we use computers — what the machine genuinely offers a life, and where people stay essential. Everything you learned here (the stages, the manager, the literal clerk) is waiting there to be used.",
  ],
};
