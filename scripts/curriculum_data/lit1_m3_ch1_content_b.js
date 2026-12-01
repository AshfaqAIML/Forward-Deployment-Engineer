// Course 1 (lit1) — Module 3 Chapter 1 content, part B: Lesson 2 (the
// click-to-app journey through the Module 2 machine) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The journey: from click to running app",
      paras: [
        "The definition is built; now watch it move. This lesson walks one ordinary act — you click an app's icon, and it opens — through the whole machine, part by Module 2 name. Nothing new is added; the point of the walk is that Module 2's map already contains the entire journey, and that software is how the parts you learned are told what to do.",
      ],
      concepts: [
        {
          term: "The app is a file — asleep in the keeper",
          what: "Before the click, the app is a file on the drive — the keeper's shelves: its long list of instructions, saved as numbers, doing nothing. Stored, patient, inert. An app that is not running is a recipe lying closed on the kitchen shelf: complete, correct, and completely idle.",
          why: "Beginners often picture a program as somehow always alive in the machine. The truth is calmer and more useful: nothing runs until it is fetched. The app asleep in the keeper is why the machine can hold a hundred programs and still be idle — the keeper holds them all without running any of them, and the desk stays clear.",
          how: "Remember the keeper's two honest properties from Module 2 Chapter 4: it keeps everything when the power is off (the app survives every shutdown — that is where it lives), and it is the slower half of the machine's memory story (fine for storing, too slow for the worker's rhythm). Both properties shape the journey: the app lives on the keeper because the keeper remembers; the app must leave the keeper to run because the keeper is slow.",
          where: "Every app on every machine: installed to the keeper (Chapter 5 of this module covers how), run from the desk, every time. The phone's home screen is a picture of the keeper's shelves — icons are pictures of sleeping programs.",
          connects: "This is Module 2 Chapter 4's storage lesson, software edition: the keeper holds numbers, and an app is numbers with a duty. The keeper's size (how much it can hold) decides how many apps can be installed; the desk's size (next concept) decides how many can run at once — a distinction this module's later chapters use constantly.",
        },
        {
          term: "The click and the copy — the manager at work",
          what: "You click the icon. The manager — the operating system, the one program that was already running — receives the click, finds the app's file on the keeper's shelves, and copies its instructions to the desk: RAM. Only now is the app running — a program is running exactly when its instructions are on the desk and the worker is obeying them.",
          why: "This single moment answers three questions beginners ask for years. Why does opening feel slower than using? (The copy takes time: keeper to desk is a real road, travelled once.) Why does the machine slow with many apps open? (Every running app holds desk space, and a crowded desk is Module 2 Chapter 3's juggling, returning.) Why did the machine need a manager at all? (Some program must find files, keep the queues, and hand out the desk — the manager is the household's permanent staff, and this moment is its daily work.)",
          how: "Walk the moment's parts. The click arrives through the gate — the input machinery of Module 2 Chapter 5 — and the manager reads it. The manager checks the keeper's shelves (it keeps a catalogue of where every file lives). It asks the desk for room. It copies. It tells the worker: new instructions, ready on the desk, begin. Four steps, a fraction of a second, and every step is a Module 2 part doing its named job. The vocabulary to keep: open a program means copy it to the desk and start the worker on it; close a program means stop the worker and clear its desk space — the app returns to its file, asleep on the keeper, unharmed.",
          where: "Every launch of every app on every machine — phones, laptops, consoles, cars: the click-and-copy, sometimes automated (the manager opens its own programs at wake-up), but never skipped.",
          connects: "The manager was introduced by name in Module 2 and given its family in this chapter's Lesson 1; this concept shows it working — the moment is the preview of this module's Chapter 3, where the operating system gets its own full chapter. The desk and the keeper are Module 2's Chapters 3 and 4, reunited as the journey's two ends.",
        },
        {
          term: "The work and the picture — the worker obeys, the screen shows",
          what: "With the app's instructions on the desk, the worker begins the instruction cycle of Module 1 — fetch, decode, execute — on the app's list instead of the manager's. And as fast as the worker works, the app sends its results outward: the picture is computed, sent through the machine's roads, and drawn on the screen. The window opens, the pointer responds, the app is alive.",
          why: "This is where the two halves meet and the definition completes itself: instructions being obeyed, by hardware, to produce something you can see. The walk makes the partnership (Module 1 Chapter 2) concrete: neither half does anything alone — the app's instructions are just numbers until the worker obeys them, and the worker has nothing to do without instructions on the desk.",
          how: "Follow one ordinary act inside the running app: you press the letter A. The gate reports the keypress; the manager routes it to the app (the app asked to be told about keys — that is part of its instructions); the worker obeys the app's list — add the letter to the document, compute the new page's picture; the picture travels to the screen and the letter appears. This is Module 2 Chapter 6's capstone narration, retold with the software half now named: every part is hardware; every instruction it obeys is software; the two together are the machine working.",
          where: "Every running moment of every program: the worker obeying, the desk holding, the screen showing — the machine's ordinary weather, now fully narrated.",
          connects: "The walk retires the course's biggest debt: Module 1's instruction cycle was taught in miniature on one light; Module 2 named every part it travels through; this chapter names what the worker is actually obeying — an app's saved list. The journey is also this module's foundation: Chapter 3 (operating systems) studies the manager; Chapter 5 (installing and updating) studies the journey's beginning — how the app's file came to be on the keeper at all.",
        },
        {
          term: "Many apps at once — the desk's crowd",
          what: "The machine can run several apps at once — a browser, a music player, a document — because the manager splits the worker's attention and the desk's space between them, many times per second. One worker (or one team of cores), many programs, each believing it has the machine to itself.",
          why: "The picture of one-moment-one-program is honest but incomplete, and beginners deserve the complete one: switching is the manager's cleverest daily trick. It explains music-while-browsing, messages-over-games, and the slowdown that comes when the crowd grows — the desk fills, and Module 2 Chapter 3's juggling begins at program scale.",
          how: "The mechanics in three honest sentences. The manager keeps a list of running programs and gives each a slice of the worker's time in turn, so fast the slices feel simultaneous. Each running program holds desk space for its instructions and its working materials, so the crowd's total is the desk's fill. When the desk is full, the machine slows — not because the worker tired, but because the manager must juggle: swap programs' materials between desk and keeper, the slow road, and every swap costs time. The practical sentences that follow: close what you are done with; the desk recovers instantly; and a machine that is slow with many apps open is not broken — it is crowded, and closing guests is the free remedy (Module 2's cost-order discipline, applied).",
          where: "Every multitasking moment of modern computing — which is nearly every moment: the phone runs dozens of programs beneath its screen; the laptop's browser alone may run many at once.",
          connects: "This concept is Module 2 Chapter 3's RAM lesson and Module 1's instruction cycle, working together at full scale — and it is the honest preview of why this module's Chapter 5 (installing, updating, removing) treats running-many-apps as a habit to manage, not just a fact to know.",
        },
      ],
      figure: {
        file: "lit1_m3_ch1_fig2_click.png",
        caption: "Figure 3.2 — From click to app: the journey through keeper, desk, worker, and screen.",
        reading: [
          "Reading the picture: three tall boxes are Module 2's residents — the keeper (storage: the app's file lives here, asleep), the desk (RAM: where the instructions are copied, ready for work), and the worker (CPU: reads instructions from the desk, millions of times per second). The arrows carry the journey: 1. the click — the manager finds the app's file; 2. the copy — instructions copied to the desk; 3. the work — the worker obeys them; 4. the picture — results drawn on the screen. The manager runs beneath everything: it finds files, copies instructions, keeps the queues, draws the screen.",
          "Trace the journey with your finger, naming each part aloud: click, keeper, desk, worker, screen. Every app you have ever opened made this exact journey — the finger-trace is the chapter's second certificate, and the five names are the Module 2 map recited as a story.",
          "Then use the picture to answer the desk-crowd question: where would a second app go? (The desk again — another copy, more desk space used.) A tenth app? The desk fills, the manager juggles, the machine slows. The picture explains both the journey and its limit.",
        ],
      },
      exercise: {
        title: "Exercise — Narrate the journey",
        task: "Without looking at the book, narrate the click-to-app journey aloud in five to eight sentences, naming every part (click, manager, keeper, desk, worker, screen) and saying what each does. Then add the two follow-up sentences: what happens to the app's file when you close the app, and why the machine slows when too many apps run at once.",
        hint: "The five stations in order: the click arrives, the manager finds the file on the keeper, the instructions are copied to the desk, the worker obeys them, the picture reaches the screen. Closing returns the app to its file, asleep and unharmed; crowding fills the desk and forces the manager to juggle.",
        solution: [
          "A model narration: I click the app's icon, and the click travels through the input machinery to the manager — the operating system, already running. The manager finds the app's file on the keeper — its instructions, saved as numbers, asleep on the shelves. The manager copies the instructions to the desk — RAM — and tells the worker to begin. The worker obeys the instructions millions of times per second, and the app's results are computed and sent to the screen: the window opens, and the app is running — which means exactly this: its instructions on the desk, the worker at work on them.",
          "The two follow-ups: when I close the app, its instructions leave the desk and its file remains on the keeper — asleep, intact, ready for the next click. When too many apps run at once, the desk fills; the manager must juggle — swapping programs' materials between desk and keeper — and every swap costs time: the machine is not broken, it is crowded.",
          "Mark yourself by the names: click, manager, keeper, desk, worker, screen — all six named, each with its one job, is full marks. If your narration ran without the book, keep it: it is the shortest complete story of a computer at work that this course will ever ask for.",
        ],
      },
    },
  ],

  terminology: [
    ["software", "the invisible half of the computer: instructions, saved as numbers, that hardware obeys"],
    ["hardware (revisited)", "the touchable half: every part you can physically touch — the case, the residents, the ports, everything outside"],
    ["touch test (promoted)", "the sorting discipline: if you can physically touch it, it is hardware; if you cannot, it is software — and an object can be hardware while its contents are software"],
    ["program", "a complete set of instructions for the machine — the recipe. An app is a program with a job of your choosing"],
    ["app / application", "the modern word for an application: a program you choose to install and run — a guest with a job: write, browse, edit, play"],
    ["instructions", "the ordered steps a program is made of — what the machine obeys; written by people, in advance, saved as numbers"],
    ["data", "the things instructions work on — the ingredients: your documents, photos, songs, saved numbers. Distinguished from instructions by one question: does the machine obey it or work on it?"],
    ["file", "a named bundle of saved numbers on the keeper — either instructions (a program's file) or data (a document, a song)"],
    ["code", "the human-readable form of instructions, before it is translated into the machine's switch-numbers; programmers write code"],
    ["run / running", "what a program is doing when its instructions are on the desk (RAM) and the worker is obeying them — a program runs from the desk, never from the keeper"],
    ["open / close", "open: copy a program's instructions from keeper to desk and start the worker on them; close: stop the worker and clear the desk space — the app's file stays on the keeper, unharmed"],
    ["system software", "the machine's own household: the operating system (the manager) and its quiet helpers — the family that runs the house"],
    ["application software", "the guests' family: programs with jobs of your choosing, installed and removed by you — the family this module's Chapter 5 manages"],
    ["operating system (preview)", "the manager: the one system program that runs from wake to sleep, finds files, keeps the queues, shares the worker and the desk, and opens all other programs — the subject of Chapter 3"],
  ],
};
