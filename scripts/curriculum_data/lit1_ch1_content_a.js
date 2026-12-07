// Course 1 (lit1) — Chapter 1 textbook content, part A.
// PROMPT 4 deliverable: complete teaching content (not a syllabus).
// Chapter: "What Is a Computer?" (Module 1 — Getting to Know Computers,
// per the user-supplied 5-chapter module list). House style: extremely
// easy English, short sentences, every term explained, every exercise
// carries a hint and a full solution.
// Plain ASCII apostrophes only (no curly quotes) for JS safety.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    module: "Module 1 — Getting to Know Computers",
    chapter: "Chapter 1 — What Is a Computer?",
    coverTitle: "What Is a Computer?",
    coverMeta: [
      "Module 1 — Getting to Know Computers · Chapter 1 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "The first chapter of the course: no prior knowledge assumed",
      "Date: 1 December 2026 · Version 1.1 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Chapter 1: What is a computer? · FDE Academy",
    lessons: ["Lesson 1 — What a computer really does", "Lesson 2 — Hardware and software: the two halves", "Lesson 3 — The operating system: your computer's manager"],
    version: "Textbook content v1.1 · 1 December 2026",
    basis: "Module 1 chapter list (user-supplied, Rounds 15-20 structure)",
    intro: {
      open: "You are beginning Computer Literacy and Digital Fundamentals, Course 1 of 10 in School A — Mathematics and Digital Foundations. This is Chapter 1 of Module 1 — Getting to Know Computers, with the title What Is a Computer? It contains three lessons: Lesson 1 — What a computer really does; Lesson 2 — Hardware and software: the two halves; Lesson 3 — The operating system: your computer's manager.",
    },
  },

  introduction: [
    "Welcome to the very first chapter of your computing journey. In this chapter you will study what a computer actually is. Not the brands. Not the prices. The machine itself, and what it does when you press a key.",
    "Why does this matter? Because almost every frustrating moment with a computer becomes smaller once you can name what is happening. When a machine freezes, when a file disappears, when a page will not load — each of these is a story about input, processing, output, or storage. Learn those four words and the machine stops being a mystery box.",
    "This chapter has three lessons. Lesson 1 explains the four stages every computer follows. Lesson 2 splits the machine into its two halves: the parts you can touch, and the instructions you cannot. Lesson 3 introduces the operating system, the manager program that keeps everything in order. By the end, you will be able to describe any computer you own — a laptop, a phone, a games console — in plain, confident words.",
  ],

  objectives: [
    "Name the four stages every computer follows: input, processing, output, and storage.",
    "Trace one simple action — pressing a letter key — through all four stages.",
    "Explain what hardware is, and give at least five examples.",
    "Explain what software is, and how it is different from hardware.",
    "Describe the processor, memory, and storage using the clerk, the desk, and the filing cabinet picture.",
    "Say what an operating system is and list its main jobs.",
    "Explain why a computer is called literal, and why that explains most surprising computer behaviour.",
    "Point to hidden computers in everyday machines such as tills and washing machines.",
  ],

  familiar: {
    paras: [
      "Start with something you already know well: a shop. You walk in with a shopping list. You ask the assistant for each item. The assistant walks to the shelves, finds the items, counts out what you need, and hands them to you in a bag. At closing time, the assistant writes down what was sold and locks the record in a filing cabinet.",
      "A computer works exactly like that shop. You give it something (your list). A worker does something with it (collects and counts). You get something back (your bag). And the record is kept for tomorrow (the filing cabinet).",
      "The shop has four moving parts in our story: what comes in, the work, what goes out, and what is remembered. A computer has the same four parts, and for eighty years these four words have described every computer ever built: input, processing, output, storage.",
      "Now picture the assistant more carefully. This assistant is extremely fast — millions of tiny tasks every second — and extremely literal. Literal means: does exactly what the note says, never what you meant. If your list says one apple, you get one apple, even if you obviously meant a bag of apples. Keep that picture. It explains almost everything a computer does, including the moments that annoy you.",
    ],
    transition: "In the next section we slow everything down and watch one single keypress travel through the machine, stage by stage.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — What a computer really does",
      paras: [
        "Here is the whole lesson in one sentence: a computer takes information in, works on it, gives a result out, and can remember it. Everything else in this course is that sentence, made richer. We will now walk through it slowly, one stage at a time, and you will never need to unlearn any of it.",
      ],
      concepts: [
        {
          term: "Input — the information that goes in",
          what: "Input is any information that travels from the world into the computer. Every key you press, every click, every tap on a screen, every photo a camera sees — all of it is input.",
          why: "A machine that cannot receive information cannot work for you. Before a computer can add, sort, search, or show anything, something must come in. Input is always the first stage; nothing else can happen before it.",
          how: "Input arrives through input devices. The keyboard turns a finger press into a signal. The mouse or trackpad turns a hand movement into a position. A camera turns light into a picture. The computer cannot see your finger — it receives the signal the device sends, and that signal is the input.",
          where: "When you type a message, each letter is input. When you tap a green call button, that tap is input. When a shop scans a bar code, the black-and-white stripes are input.",
          connects: "Input is stage one of four. In Lesson 2 you will meet the physical parts that make input possible, and in your everyday life you can already spot input everywhere: every button on every machine is an input device waiting to be pressed.",
        },
        {
          term: "Processing — the work done on the information",
          what: "Processing means working on the input: comparing, adding, sorting, copying, deciding. It is the thinking-like part of the machine, although a computer does not think the way a person does. It follows instructions, step by step.",
          why: "Raw input is useless on its own. A list of key presses means nothing until something combines the letters into words and the words into commands. Processing turns input into an answer.",
          how: "One part does almost all of this work: the processor. You will also hear it called the CPU, which stands for central processing unit. Think of the processor as a clerk. The clerk sits at a desk, picks up one instruction at a time, does it exactly as written, and immediately picks up the next. A single instruction is tiny — one small step, like adding two numbers. The power comes from speed: a modern processor performs billions of these small steps every second.",
          where: "A calculator app processes when it adds. A game processes when it decides whether the ball crossed the line. A search box processes when it matches your words against millions of pages.",
          connects: "Processing sits between input and output — it is the second of the four stages. The clerk picture returns in Lesson 2, where the clerk gets a desk (memory) and a filing cabinet (storage).",
        },
        {
          term: "Output — the result that comes out",
          what: "Output is any information that travels from the computer back to the world: a letter appearing on the screen, a song from the speakers, a printed page, a phone vibrating.",
          why: "Work done inside the machine is invisible and useless to you until it comes out. Output is the computer answering you.",
          how: "Output leaves through output devices. The screen turns signals into glowing dots that form letters and pictures. The speakers turn signals into sound waves. The printer puts ink on paper. Just as with input, the computer does not speak directly — it sends signals to devices that do the final step.",
          where: "The letter A appearing as you type. The total on a till screen. The beep of a microwave. The route drawn on a map.",
          connects: "Output is stage three. Notice the pattern: input is you talking to the machine, output is the machine talking back. A conversation with a computer is nothing more than these two stages taking turns, with processing doing the thinking between them.",
        },
        {
          term: "Storage — keeping information for later",
          what: "Storage means keeping information in a way that survives after the power goes off. Saved photos, documents, songs, and games are all kept in storage.",
          why: "Without storage, everything would vanish the moment the machine sleeps or loses power. Storage is the difference between a machine that helps you for one session and a machine that remembers your whole life's work.",
          how: "The main storage place is the drive. Think of it as a filing cabinet: slow to walk to, but safe and permanent. Information kept there is organised into files — named containers, one per document, photo, or song. Files are the drawers and folders of the cabinet. A later module of this course is entirely about that cabinet, because it is the single most useful thing a beginner can master.",
          where: "Your photos from two years ago. The report you saved yesterday. The game that resumes exactly where you left it.",
          connects: "Storage is stage four, and it loops back: information taken out of storage (a photo you open) becomes input for new processing. The four stages are not a straight road; they are a circle that runs all day.",
        },
        {
          term: "Fast and literal — the two properties that explain everything",
          what: "A computer is extremely fast and extremely literal. Literal means it does exactly what its instructions say — never what you meant, never what would be polite, never what seems obvious.",
          why: "These two words explain almost every surprising computer behaviour. The machine is not moody and it is not out to get you. It is fast, so things happen before you can watch them. It is literal, so it follows the exact instruction, even when the instruction is wrong or unwelcome.",
          how: "Go back to the clerk. The clerk reads the note and does it, precisely, with no guessing. If a form's instructions say clear the box when the back button is pressed, the box is cleared — even if you pressed back by accident and even if you will be upset about it. The clerk cannot read your mind, because there is no mind to read: there is only the instruction.",
          where: "Autocorrect changing a word you actually wanted. A page forgetting what you typed when you press the wrong button. A search finding exactly the word you typed, not the word you misspelled.",
          connects: "This idea is planted here on purpose. In a later module you will type commands into a terminal, and the machine will obey them exactly — one wrong letter and the command fails. In programming (later schools), the same idea is called a bug: the program did what the code said, not what the programmer meant. One idea, whole career.",
        },
        {
          term: "Computers hiding everywhere",
          what: "Small computers live inside many everyday machines. They are called embedded computers — embedded simply means placed inside something else.",
          why: "If you only count laptops and phones, you use a few computers a day. If you count embedded ones, you use dozens. Knowing this widens your picture of what a computer is.",
          how: "Each hidden computer runs the same four stages, but with one fixed job and a fixed program. A washing machine takes input (the dial position, the door switch), processes (follows the wash program), gives output (spins, beeps), and uses storage (remembers the program you chose).",
          where: "Cash tills, ATMs, microwaves, lifts, cars (many of them), traffic lights, card readers.",
          connects: "Your phone is in this family too: a computer small enough for a pocket. The four-stage model does not care about size or price — it fits a washing machine, a phone, and a room-sized machine equally well.",
        },
      ],
      figure: {
        file: "lit1_ch1_fig1_stages.png",
        number: "Figure 1.1",
        caption: "Figure 1.1 — The four stages every computer follows. Storage is drawn below because it serves all the others.",
        reading: [
          "Reading the picture, label by label: INPUT (top left) is everything that goes in — the keyboard, mouse, and trackpad shown underneath the word. PROCESSING (top middle) is the processor doing the work. OUTPUT (top right) is the result coming out — the screen, printer, and speakers.",
          "The two arrows between the top boxes show the journey: information travels in, and the answer comes out. STORAGE sits below in the orange box, with two orange arrows: save (remember) sends information down into storage, and load (recall) brings it back up. The drive is called the filing cabinet because that is exactly its job.",
          "Test yourself with the picture: cover the labels and name the four boxes. Then say, out loud, one example of each from your own desk.",
        ],
      },
      exercise: {
        title: "Your exercise for Lesson 1 — the calculator trace",
        task: "Open the calculator on your phone or computer (it is a program, and it is free to open). Press these buttons: 7, then +, then 5, then =. Now write one short line for each of the four stages: what was the input, what was processed, what was the output, and what could be stored?",
        hint: "Follow the arrows in Figure 1.1. The input is every button you pressed. The processing is the one moment of work — there is exactly one. The output is the number you saw. Storage is what would still be there if you closed and reopened the app.",
        solution: [
          "Input: the button presses — 7, +, 5, and =. Each press sent a signal into the machine.",
          "Processing: the moment the machine added 7 and 5, following its built-in instructions.",
          "Output: the number 12 shown on the display.",
          "Storage: some calculators remember the last result, and the calculator app itself stays installed — that is storage at work. If nothing about your calculation is remembered, that is also an answer: this little program simply did not use stage four.",
          "Check yourself: every stage is named, and each one got its own line. If you wrote all four, you have done what this lesson promised.",
        ],
      },
    },
  ],
};
