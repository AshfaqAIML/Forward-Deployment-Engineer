// Course 1 (lit1) — Chapter 1 textbook content, part B: Lessons 2 and 3.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Hardware and software: the two halves",
      paras: [
        "In Lesson 1 you learned the four stages. Now we look inside the machine and find out who does each stage. The answer comes in two halves: the half you can touch, and the half you cannot. That is the cleanest split in all of computing, and it never changes.",
      ],
      concepts: [
        {
          term: "Hardware — the parts you can touch",
          what: "Hardware means every physical part of a computer system. If you can point at it, tap it, or hold it, it is hardware.",
          why: "Without hardware there is nothing to run anything on. Software is ideas; hardware is the body that carries the ideas out. Every one of the four stages needs hardware to happen.",
          how: "Learn hardware through the stages it serves. Input hardware: the keyboard, the mouse or trackpad, the camera, the microphone, a scanner. Processing hardware: the processor, the CPU — the clerk from Lesson 1. Output hardware: the screen, the speakers, the printer. Storage hardware: the drive — the filing cabinet. Two more parts matter so much that they get their own lesson later: memory (RAM), the clerk's desk, and the connections between everything, the cables and wireless links.",
          where: "The laptop on a desk is all hardware in one box. A phone squeezes the same parts behind the glass. A desktop separates them into a screen, a keyboard, a mouse, and a case full of parts.",
          connects: "Every input, output, and storage device in Lesson 1's picture is hardware. When something physically breaks — a cracked screen, a dead key — it is a hardware problem, and knowing the word is the first step to describing the problem to someone who can fix it.",
        },
        {
          term: "Software — the instructions you cannot touch",
          what: "Software means the sets of instructions that tell the hardware what to do. You cannot touch software. You can only run it, watch it work, and sometimes, in a file, store it.",
          why: "Hardware without software is a shop full of shelves and no staff: everything is there, nothing happens. The instant you press the power button, software takes over and starts giving the orders.",
          how: "Think of software as recipes. A recipe is a list of steps for a cook to follow. A program is a list of steps for a processor to follow. That is the honest difference. Recipes you keep in a book; programs the computer keeps in storage as files. When you open a program, the steps are copied onto the clerk's desk (memory) so the processor can follow them quickly.",
          where: "Your browser (the program that shows websites), your email app, your music player, your games, the photo editor, the maps app. Even the calculator you used in Lesson 1's exercise.",
          connects: "Software is the literal instructions from Lesson 1: fast and literal describes the hardware following the software. And one special piece of software — the operating system — is important enough to get all of Lesson 3.",
        },
        {
          term: "Applications — the software you choose",
          what: "An application is a program built for one job that a person wants done: browse the web, send email, edit a photo, play music. People often shorten it to app.",
          why: "Applications are where you live. You rarely think about the machinery underneath; you open an app and do your thing. Naming apps as a category separates the tools you choose from the machinery you inherit.",
          how: "Applications are installed — copied onto the machine and introduced to the operating system so it knows how to run them. A later module covers installing and removing apps safely; for now you only need the idea: an app is a guest, the operating system is the host, and installation is the introduction.",
          where: "On a phone, every rounded square on the home screen is an application. On a computer, the ones you have probably met: a browser, an email program, a word processor.",
          connects: "In Figure 1.2 below, the software half is almost all applications. The exception — the operating system — sits at the bottom of that half because it is the foundation the others stand on.",
        },
        {
          term: "Hardware needs software, software needs hardware",
          what: "The two halves are useless alone. A processor with no instructions does nothing. Instructions with no processor have no one to follow them.",
          why: "This sounds obvious, but it answers a classic beginner question: is my problem a broken part or a confused program? If the screen stays black, either the screen (hardware) is broken, or something told it to stay dark (software). Same symptom, two possible halves.",
          how: "The partnership works like a restaurant. The kitchen and the tables are hardware. The recipes and the menu plan are software. Take away either one and nobody eats. When something goes wrong, your first diagnostic question is always the same: which half is misbehaving?",
          where: "A frozen machine is usually software stuck in a bad loop. A key that never responds is usually hardware. A slow machine can be either — you will unwrap that mystery as the course continues.",
          connects: "This question — which half? — is the beginning of troubleshooting, a skill later modules turn into a habit. Every professional engineer asks it before touching anything.",
        },
      ],
      figure: {
        file: "lit1_ch1_fig2_halves.png",
        number: "Figure 1.2",
        caption: "Figure 1.2 — The two halves of a computer: hardware (left) and software (right).",
        reading: [
          "Reading the picture: the left card lists six hardware parts — screen, keyboard, mouse or trackpad, processor, memory, storage — and the right card lists six software examples — operating system, browser, email app, music player, games, photo editor.",
          "Notice that the operating system is listed under software, not hardware, even though it feels like part of the machine. It is a program — the most important one, but still a program.",
          "Use the picture as a sorting game. Cover the right card and try to name six software examples from your own phone. Then cover the left and name six hardware parts of the machine you are sitting at now.",
        ],
      },
      exercise: {
        title: "Your exercise for Lesson 2 — the sorting desk",
        task: "Sort these six items into hardware or software. Write H or S beside each, and one short reason. Items: (1) a scanner, (2) a messaging app, (3) an external drive, (4) a monitor, (5) a saved video, (6) a drawing program.",
        hint: "The one question that decides every item: can you physically touch it? The saved video is the tricky one — think about whether the video is a thing or a piece of stored information.",
        solution: [
          "1 scanner — H (a physical input device: it turns paper into a picture signal). 2 messaging app — S (a program). 3 external drive — H (a physical storage device you can hold). 4 monitor — H (a physical output device). 5 saved video — S (stored information; the drive it sits on is the hardware). 6 drawing program — S (a program).",
          "Score yourself: five or six right means you have the split. Fewer than five, re-read Figure 1.2 and try again tomorrow — the split always clicks after a night's sleep.",
          "Notice the pattern in the tricky one: anything stored as a file (a video, a song, a document, a program) is software, even though you found it on a physical drive. The drive is hardware; what it holds is not.",
        ],
      },
    },
    {
      no: 3,
      title: "Lesson 3 — The operating system: your computer's manager",
      paras: [
        "Two lessons ago you met the clerk. One clerk, one desk, one cabinet — but a real computer runs dozens of programs at once, and they all want the desk. Something must hand out desk space, guard the cabinet, and settle arguments. That something is the operating system, and this lesson introduces the most important program on any machine.",
      ],
      concepts: [
        {
          term: "Operating system — the manager program",
          what: "An operating system (often shortened to OS) is the main software that manages the whole machine. It starts when the machine starts, and it runs until it shuts down.",
          why: "Without a manager, every application would have to know every detail of every printer, every keyboard, every drive in the world — an impossible amount of knowledge duplicated everywhere. The operating system knows the machine, so applications only need to ask it. One expert, many customers.",
          how: "Picture a hotel. Guests arrive (programs you open). The manager assigns each one a room (memory on the desk), keeps the keys to the storage rooms (the cabinet), handles all deliveries to the outside world (screen, printers, network), and when a guest leaves, cleans the room for the next one. The manager also keeps the peace: if two programs want the speaker at once, the operating system decides who gets it and for how long.",
          where: "On most laptops and desktops the operating system is Microsoft Windows or Apple's macOS. On phones it is Android or iOS (the iPhone system). Games consoles, smart TVs, and cars all have their own.",
          connects: "The OS is software — that is why it sat in the software half of Figure 1.2. It is the first program the machine loads, and every application you have ever used stood on top of it.",
        },
        {
          term: "The four jobs of the operating system",
          what: "An operating system does four big jobs: manages the desk (memory), manages the cabinet (storage and files), talks to the devices (input and output), and runs the programs (starting them, sharing time, stopping them).",
          why: "These are exactly the problems a manager must solve when many workers share one workshop. Naming the four jobs gives you a map: when something goes wrong, you can point at the job that is failing.",
          how: "Job one, the desk: the OS decides which programs sit in memory and how much room each gets; that is why closing programs can free the machine up. Job two, the cabinet: the OS keeps the list of all files and folders — a later module is built on this. Job three, the devices: when you click print, the application does not know your printer; it asks the OS, and the OS speaks to the printer. Job four, the programs: the OS starts them, gives each a turn of the processor's attention, and closes them cleanly.",
          where: "The taskbar or dock showing your open programs — that is job four, made visible. The file list — job two. The message asking permission before an app may use the camera — job three, guarding a device.",
          connects: "Each job returns later in the course: files and folders, memory and storage, installing and removing programs — the practical module builds on all four. You are not expected to master them now — only to know the map exists.",
        },
        {
          term: "Starting up — the morning routine",
          what: "Starting a computer (booting) is the operating system waking up: checking the parts, loading itself from storage into memory, and getting the desk ready.",
          why: "The machine is empty when power arrives — the processor has instructions ready to run but nothing loaded. Something must fill the desk before any work is possible.",
          how: "Boot is short for bootstrap, an old phrase meaning pulling yourself up by your own bootstraps — the machine uses a tiny first program to load the big one. You watch it happen: the maker's logo, a pause, then the login screen. The pause is the manager checking parts and moving itself into memory.",
          where: "The 20 to 60 seconds after you press power. Phones do a faster, quieter version of the same routine.",
          connects: "The restart advice you will meet as the course continues — turn it off and on again — works because rebooting gives the operating system a clean desk: every program off the desk, every argument forgotten, the four jobs restarted fresh.",
        },
        {
          term: "Windows, macOS, Android, iOS — same job, different managers",
          what: "Different companies build different operating systems, but all of them do the same four jobs. Windows and macOS run laptops and desktops; Android and iOS run phones and tablets.",
          why: "Beginners often worry that skills learned on one system are useless on another. The opposite is true: because every OS does the same four jobs, the concepts transfer completely. Only the button positions change.",
          how: "Compare two hotels with different wallpaper: the manager's job list is identical. Where Windows puts a setting in one menu, macOS may put it in another — but it is the same setting, doing the same job three. This course shows both systems side by side for exactly this reason.",
          where: "A family with one Windows laptop and one iPhone is using two operating systems daily, and the file, memory, and device ideas apply to both without change.",
          connects: "From this module onward, many skills in this course are taught as the idea first, then the click on each system. Learn the idea once, find the button twice.",
        },
      ],
      figure: {
        file: "lit1_ch1_fig3_manager.png",
        number: "Figure 1.3",
        caption: "Figure 1.3 — The layers of a computer: the operating system manages everything between you and the hardware.",
        reading: [
          "Reading the picture from top to bottom: YOU at the top — your clicks, taps, and typing. APPLICATIONS next — the programs you use. The OPERATING SYSTEM in the teal band — the manager. HARDWARE at the bottom — the physical parts.",
          "The arrows matter as much as the bands. On the left, your wishes travel down: you click, the application asks the manager, the manager instructs the hardware. On the right, results travel up: the hardware answers the manager, the manager hands the result to the application, the application shows it to you.",
          "Nothing skips a layer. When you press a key, the signal goes up through all four bands before a letter appears — and it still takes less than a blink, because the trip is measured in tiny fractions of a second.",
        ],
      },
      exercise: {
        title: "Your exercise for Lesson 3 — meet your own manager",
        task: "Find out which operating system your own computer or phone runs, and its version. On Windows: open the Start menu, type about your PC, and press Enter; the line Windows specification names the version. On a Mac: open the Apple menu (top left) and choose About This Mac. On Android: open Settings, then About phone. On an iPhone: Settings, then General, then About. Write down what you found, then write one sentence naming one thing the OS did for you today.",
        hint: "You are looking for a name like Windows 11, macOS Sequoia, Android 15, or iOS 18. The one-sentence part is the real exercise: name a job — desk, cabinet, devices, or programs — and a moment it helped you.",
        solution: [
          "What you should find: a name and a version number, for example Windows 11 (year 2024 release) or iOS 18. The exact numbers do not matter; what matters is that you now know where to look — this is the first setting every support engineer asks about.",
          "Sample sentences for the second half: My OS managed the desk when it kept my music playing while I read email. My OS guarded the cabinet when it asked for my password before opening my files. My OS talked to the devices when it sent my document to the printer. My OS ran the programs when it switched between two apps without either one forgetting its place.",
          "Check yourself: if your sentence names one of the four jobs — memory, storage, devices, programs — and a moment from your own day, it counts. If it does not, look at Figure 1.3 again, pick a band, and try once more.",
        ],
      },
    },
  ],
};
