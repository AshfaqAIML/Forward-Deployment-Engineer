// Course 1 (lit1) — Module 3 Chapter 1 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard. Try each one honestly before its answer — the attempt is the learning, and the answer key sits at the chapter's very end, kept separate on purpose. Several questions reuse Module 2 knowledge; noticing which ones is itself a lesson.",
    beginner: [
      { q: "B1. Give the one-sentence definition of software, and say what each of its four load-bearing words contributes.", hint: "Instructions, saved, as numbers, obeyed — the recipe written in switch-language, waiting on the keeper, performed by the worker." },
      { q: "B2. Apply the touch test to these five: a printer, an operating system, a photo file, a USB stick, the picture on the screen.", hint: "One question: can you physically touch it? And the stick is the chapter's border case — say both answers." },
      { q: "B3. Name the two families of software, give the household role of each (manager or guest), and one example of each from your own machine.", hint: "One family runs the house and never takes a day off; the other arrives by your choice, stays while wanted, and leaves." },
    ],
    intermediate: [
      { q: "I1. Explain the difference between instructions and data using the recipe picture — then sort: a song file, a music player app, this chapter's PDF, the program that displays it, your saved game progress.", hint: "One question sorts them all: does the machine obey it, or work on it? The recipe is replaceable; the ingredients are yours." },
      { q: "I2. Narrate the click-to-app journey in five stations, naming each part — then answer: what is the app doing when it is closed, and what exactly does 'running' mean?", hint: "Figure 3.2's stations: click, manager, keeper, desk, worker — screen as destination. Closed means asleep on the shelf; running means on the desk, being obeyed." },
      { q: "I3. Your machine is slow with six apps open. Name the part that is full, explain the juggling that follows, and give the remedy in cost order — then say why the worker is not the problem.", hint: "Module 2 Chapter 3's desk, at program scale: whose space does every running app hold, and which road does the manager's swapping use?" },
    ],
    challenging: [
      { q: "C1. A friend says: 'I deleted the app, so my documents are gone too.' Another says: 'I removed the app, but my documents are safe.' Both are talking about the same app. Explain what actually happens to documents when an app is removed, why both friends could be right, and the one habit that settles the question before it arises.", hint: "Instructions and data live side by side but are not one thing — the honest answer includes the word 'mostly', and the habit is Module 2's rule, aimed at the right half." },
      { q: "C2. Design the five-step crash procedure for a household help-sheet, in cost order, with one sentence per step on why it sits where it sits. Then add the two sentences that stop panic: what a crash is, and what it never is.", hint: "Wait, reopen, restart, update, report — cheapest first. The desk was cleared; the file is on the keeper; the hardware was never hurt." },
      { q: "C3. The chapter's three properties — copied perfectly, updated, broken — all come from one cause. Name the cause, then explain each property as the cause wearing different clothes, and say which property explains each of: the app store, the overnight menu change, the restart cure.", hint: "Software is numbers, not parts — and numbers copy exactly, can be rewritten, and can be wrong. Match each daily mystery to its property, then all three properties to their one cause." },
    ],
  },

  revision: [
    "Software is instructions, saved as numbers, that hardware obeys — the recipe, written in the switch-language of Module 1 Chapter 3, waiting on the keeper, performed by the worker.",
    "The touch test sorts the two halves: if you can physically touch it, it is hardware; if you cannot, it is software. Border cases say both answers: a USB stick is hardware carrying software; a shop's box is hardware that carried software.",
    "Inside the software half: instructions (the recipe — what the machine obeys) and data (the ingredients — what the machine works on). One question sorts them: does the machine obey it or work on it?",
    "The two families: system software (the machine's household — the operating system, the manager) and application software (the guests — apps with jobs of your choosing: write, browse, edit, play). App is simply the modern word for application.",
    "A running program is instructions on the desk (RAM) with the worker obeying them. An unopened app is a file, asleep on the keeper — an icon is a picture of a sleeping file.",
    "The click-to-app journey: click (through the gate to the manager), manager (finds the file on the keeper), copy (keeper to desk), worker (obeys, millions per second), screen (the picture). Every app you have ever opened made this exact journey.",
    "Many apps at once: the manager splits the worker's attention and the desk's space between them, switching many times per second. A crowded desk means juggling between desk and keeper — the slow road — and closing guests is the free remedy.",
    "Software's honest character, from one cause (it is numbers, not parts): copied perfectly (the zero-cost twin — property, not permission), updated (instructions replaced, data preserved — change is its nature, not a betrayal), broken (bugs live in instructions; crashes clear the desk; the hardware is never hurt).",
    "The crash procedure, in cost order: wait, reopen, restart, update, report — cheapest first, and the first two cure nearly everything.",
    "The module's plan, now visible: Chapter 2 sorts the two families in full, Chapter 3 studies the manager, Chapter 4 walks two real systems, and Chapter 5 teaches the guests' whole life-cycle — installing, updating, removing.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): every deployment is instructions meeting hardware — our engineers install software on machines whose parts they must already be able to name (Module 2's map) and whose behaviour they must be able to narrate (this chapter's journey). The click-to-app story is the deployment story: the file fetched, the copy made, the worker set running — and when a deployment fails, the five stations are the first five questions asked.",
    "Programming: writing software is writing the recipe — a programmer's code is the human-readable form of the instructions this chapter defined. Every programming course begins exactly where this chapter ends: instructions, saved as numbers, that hardware obeys; the programmer is the person who chooses the numbers' order.",
    "Data work: the instructions/data distinction is the analyst's daily bread — the tools (instructions) are replaceable and shared, but the data (the client's records, the year's figures) is unique and guarded. Every data pipeline ever built is a recipe working on ingredients, and every data disaster story is a lesson about which half was irreplaceable.",
    "Artificial intelligence: an AI model is data that behaves like instructions — numbers, saved on the keeper, that the machine obeys to produce answers. It is the software half's newest guest, and it makes the chapter's questions urgent: what obeys, what is worked on, what is copied, what is updated — the vocabulary of this chapter is the vocabulary of the AI conversation.",
    "Your next step in this course: the two halves are named and the journey is walked. Chapter 2 takes the software half's first cut — system software against application software, the manager's duties against the guests' — and gives each family the full lesson it was promised in preview here.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The definition: software is instructions, saved as numbers, that hardware obeys.",
        "The four load-bearing words: instructions — an ordered list of steps, like a recipe (the order matters; a shuffled recipe is a different dish). Saved — written in advance, waiting on the keeper (the program exists before it runs, and survives every shutdown). As numbers — the on-off switch language of Module 1 Chapter 3 (binary made large: every step is numbers, because switches are all the worker can read). Obeyed — performed by hardware (the worker fetches, decodes, executes; instructions without hardware are just numbers, and hardware without instructions is a paperweight).",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The five, sorted: printer — hardware (touch it; an output device, Module 2 Chapter 5's family). Operating system — software (the manager; system family). Photo file — software (data: the machine works on it). USB stick — hardware, carrying software inside it: the stick is the keeper's smallest form, and the files on it are numbers — the border case that says both answers. The picture on the screen — not hardware: it is light, produced by hardware obeying instructions; the screen is hardware, the picture is not.",
        "Full credit names all five with the one question — can you physically touch it? — and gives the stick (and ideally the picture) their honest double answers.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The two families: system software — the machine's household, the manager's family: the operating system and its quiet helpers; it runs from wake to sleep, keeps the queues, shares the worker and the desk, and opens all other programs. Application software — the guests' family: programs with jobs of your choosing, installed and removed by you.",
        "Examples (yours will differ): system — the machine's operating system (whatever its name); applications — the browser, a photo editor, a messaging app, a game. Any three honest examples from the learner's own machine are full marks; the household roles (manager / guest) must be attached to the right family.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The recipe picture: instructions are the recipe — written once, followed many times, replaceable at the shop; data is the ingredients — unique to today's dish, bought or grown by you, gone if spilled. The machine obeys instructions and works on data.",
        "The sort: song file — data (the player works on it). Music player app — instructions (the machine obeys it). The chapter's PDF — data (you read it; the reader program works on it). The program that displays it — instructions. Saved game progress — data (the game obeys its own instructions while working on your progress).",
        "Full credit sorts all five with the one question — and adds the practical consequence: the data items are what Module 2's 3-2-1 rule protects, because they are the half that cannot be fetched again.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The journey, five stations: (1) Click — the pointer lands on the icon, and the click travels through the input machinery (the gate) to the manager. (2) Manager — already running, it receives the click, checks its catalogue, and finds the app's file on the keeper's shelves. (3) Keeper to desk — the manager copies the instructions to RAM: the copy is the whole difference between asleep and running. (4) Worker — the instruction cycle begins on the app's list, millions of steps per second. (5) Screen — the app's results are computed and drawn: the window opens. (The screen is the destination rather than a sixth station — any narration that includes it is complete.)",
        "Closed: the app is a file on the keeper, asleep and unharmed — closing cleared the desk space and stopped the worker; the file was never touched. Running means exactly: its instructions are on the desk, and the worker is obeying them — nothing more mystical.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The full part: the desk — RAM. Every running app holds desk space for its instructions and its working materials, and six apps' worth of holding fills it.",
        "The juggling: when the desk is full, the manager swaps programs' materials between desk and keeper — the slow road — so that each program gets its slices of the worker's time. Every swap costs time, and the swaps repeat as long as the crowd exceeds the desk.",
        "The remedy, in cost order: close the apps you are done with — free, instant, and sufficient. (Restarting the machine is the heavier remedy: it empties the desk entirely, but it costs the whole session's setup.)",
        "Why the worker is not the problem: the worker obeys whatever is on the desk, at its constant rhythm — it does not tire and does not slow. The slow feeling comes from the road between desk and keeper, not from the worker's pace: a crowded desk, not a tired part. (Full credit connects this to Module 2 Chapter 3's juggling — the same lesson, at program scale.)",
      ],
    },
    {
      ref: "C1",
      answer: [
        "What actually happens: removing an app removes its instructions — the recipe leaves the kitchen. The documents (data) were never part of the app: they are separate files, and removing the app's file does not remove theirs. So the second friend is right in the ordinary case — and the first friend is not wrong to worry, because of the honest 'mostly'.",
        "Why both could be right: some apps keep their data in the app's own folder or in the app's care (some games keep progress beside the program; some tools keep settings inside their own house), and a careless removal — or an over-eager cleanup — can take the app's house with the app. The chapter's word 'mostly' carries exactly this: usually the data stands, sometimes it is swept along, and the boundary depends on the app's design.",
        "The habit that settles it beforehand: back up the data — Module 2's 3-2-1 rule, aimed at the irreplaceable half. With the documents backed up, either friend's outcome is survivable: the instructions can be re-fetched in minutes, and the data — the only half that matters — is safe regardless of what the removal sweeps. The deeper lesson: the instructions/data distinction is not a classification game; it is the reason backup exists.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The help-sheet, five steps in cost order: 1. Wait — a frozen moment often passes on its own; thirty seconds costs nothing and sometimes cures everything (that is why it is first). 2. Reopen — the crash already cleared the desk space, and the app's file is safe on the keeper; reopening repeats the journey and works nearly every time (the cheapest action that uses the chapter's knowledge). 3. Restart — the manager's own cure: the whole desk is cleared, every queue starts fresh; heavier, because it closes everything, which is why it sits third. 4. Update — persistent bugs are mistakes in the instructions, and only the maker can rewrite the list; the mend arrives as an update, from the official source (fourth because it needs the problem to be persistent, and a network). 5. Report — the maker cannot mend what it never hears about; the report helps every user of the app, not just this machine (last because it cures nothing today).",
        "The two anti-panic sentences: A crash is a running program stopping — the manager clears it from the desk, and nothing is damaged. It is never hardware damage: the parts are untouched, the file is safe, and the machine recovers — the panic is optional.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The cause: software is numbers, not parts — instructions saved as switch-numbers. Everything software does that hardware cannot flows from that one nature.",
        "The three properties as the cause wearing different clothes: Copied perfectly — numbers copy exactly, at almost no cost, so a program's twin is the program (hardware is one object; a second must be built and shipped). Updated — numbers can be rewritten, so the instructions half is replaceable while the machine sits untouched (a changed menu is a new list on the same shelves). Broken — a wrong number is a wrong step, so software can misbehave with nothing broken (a bug is a mistake in the list; the parts are fine).",
        "The daily mysteries matched: the app store — copied perfectly (the same file, downloaded a million times: the property as an economy). The overnight menu change — updated (new instructions replacing old, data preserved: the property as maintenance). The restart cure — broken, in its recoverable form (the manager clears the bad guest from the desk and starts the queues fresh: the property as procedure).",
        "Full credit traces all three mysteries through their properties to the single cause — and the sentence worth keeping: hardware is matter, software is information, and every difference between them is that difference showing.",
      ],
    },
  ],
};
