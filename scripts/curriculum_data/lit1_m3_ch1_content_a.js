// Course 1 (lit1) — Module 3 Chapter 1 content, part A.
// Chapter: "What Is Software?" (Module 3 — Understanding Software).
// The module's opening chapter: software defined, the touch test
// revisited as the sorting rule, software met as instructions + data,
// and the click-to-app journey using the Module 2 map.
// Arithmetic in scripts/lit1_m3_math_check.py.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Understanding Software",
    chapter: "What Is Software?",
    coverTitle: "What Is Software?",
    coverMeta: [
      "Module 3 — Understanding Software · Chapter 1 of 5 (module opening)",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Module 2's whole machine (the worker, the desk, the keeper, the manager)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 3, Chapter 1: What is software? · FDE Academy",
    intro: {
      para: "Module 2 ended with a promise kept: the machine had no unnamed parts left. You can name the worker, the desk, the keeper, the doors, and the corridors. But a machine with named parts and no instructions is a very expensive paperweight. The hardware half of the computer is complete — this module opens the other half, the half you cannot touch, the half that tells every part what to do. This chapter asks the module's first question plainly: what is software?",
      para2: "The answer this chapter builds is short enough to say in one breath — software is instructions, saved as numbers, that hardware obeys — but it earns every word. You will meet the two families of software (the system family and the application family), watch one program make the journey from its file in the keeper to the lit screen (every part of that journey is Module 2 knowledge, reused), and learn the vocabulary — program, app, file, code, run — that the rest of this module will use in every paragraph.",
      para3: "Three lessons carry the opening. Lesson 1 defines software with the touch test, sorts a whole desk of things into the two halves, and separates software from data — the companion idea beginners most often blur. Lesson 2 walks the click-to-app journey through the Module 2 machine, name by name. Lesson 3 closes with software's honest character: it can be copied, updated, and broken — and what that means for the person who owns the machine.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. These are the module's foundation words — the next four chapters use them in every paragraph, so keep this table beside you until they feel like your own.",
    workedIntro: "The worked examples use no new machinery: a desk-full of objects sorted by the touch test, a specification sheet's software line translated, and one app's journey narrated part by part. Module 2 gave you the whole machine; these examples make you use it.",
  },

  objectives: [
    "Define software in one sentence: instructions, saved as numbers, that hardware obeys — and say what each word of the definition earns.",
    "Apply the touch test to any object, digital or physical, and sort it into hardware or software with confidence.",
    "Name the two families of software — system software and application software — and give three examples of each from your own machine.",
    "Distinguish software from data: the recipe versus the ingredients, the instructions versus the things they work on.",
    "Narrate the click-to-app journey — file in the keeper, copy to the desk, work by the worker, picture on the screen — naming every part by its Module 2 name.",
    "Explain what an operating system is in one honest sentence, and say where it lives while the machine runs.",
    "Say what happens when software is updated, and why the machine's half-silver rule (software can be changed; hardware mostly cannot) matters to every owner.",
  ],

  familiar: {
    paras: [
      "Think of a music player you can hold — or the one built into your phone. The case, the screen, the buttons, the battery: you can touch every one of them, and Module 2 gave you their names. Now think of the song itself. You cannot touch a song. You can touch the speaker it comes out of, and you can touch the cable that carries it, but the song — the melody, the words, the arrangement — has no surface, no weight, no shape. It is real, it plays, and it cannot be picked up.",
      "Software is like that song. It is real — it runs, it works, it can be bought, lost, updated, and broken — but it has no surface you can run a finger over. It lives on hardware (the way a song lives on a phone), it travels through hardware, and it is useless without hardware — but it is not hardware, and the difference matters every day of your computing life. The shop sells you a machine with 8 gigabytes of desk space; the machine is nearly worthless until software — the manager and the apps — is loaded onto it.",
      "There is a second likeness worth holding: a song is instructions of a kind — arranged notes, in an order, that musicians follow. Software is the same idea taken all the way: it is instructions, written by people, in an order, that the machine follows. This chapter makes that idea exact, gives you the sorting test that never fails, and then — because you already own the whole Module 2 map — walks one click of an app's icon through the machine you can now name part by part.",
    ],
    transition: "We begin where the idea begins: the definition, the touch test, and the two families into which every piece of software you will ever meet falls.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The invisible half: software defined and sorted",
      paras: [
        "Module 2 Chapter 1 planted the touch test as a two-second rule; this lesson grows it into a complete sorting discipline. What software is, what it is made of, and how any object — a keyboard, a song file, an operating system, a printer — sorts into the machine's two halves: this is the ground the whole module stands on.",
      ],
      concepts: [
        {
          term: "Software — instructions, saved as numbers",
          what: "Software is a set of instructions, saved as numbers, that hardware obeys. Each word of that definition is load-bearing: instructions (an ordered list of steps, like a recipe), saved (written down in advance, waiting on the keeper), as numbers (the on-off switch language of Module 1 Chapter 3), that hardware obeys (the worker reads and performs them, millions per second).",
          why: "Beginners often stop at 'software is what you cannot touch' — true, but empty. The full definition explains everything the module will meet: why software can be copied perfectly (numbers copy exactly), why it can be updated (instructions can be rewritten), why it can break (an instruction can be wrong, or point somewhere it should not), and why it needs hardware at every step (instructions with nothing to obey them are just numbers).",
          how: "Hold the definition against a real example. A word processor app: a programmer wrote a long ordered list of steps — when the person presses a key, add the letter to the document; when they press save, write the document to the keeper; when they move the pointer, redraw the screen — and the list was translated into switch-numbers and saved on the drive. Press the icon, and the machine obeys the list. Every app, every game, every system program: same shape, different lists. The recipe picture from Module 1 holds exactly: hardware is the kitchen, software is the recipe, and the dish is whatever the two make together.",
          where: "Every program on every machine you own: the system that wakes the phone, the browser reading this page, the keyboard's tiny internal list, the washing machine's cycle controller — software lives wherever a machine follows a saved list.",
          connects: "This is Module 1 Chapter 3's promise kept at full size: the instruction cycle and the binary system, taught in miniature, are the actual substance of the software half. And it completes Module 2's map: the machine you learned part by part was always obeying saved instructions — now the instructions get their own chapter.",
        },
        {
          term: "The touch test, promoted to a sorting discipline",
          what: "The touch test: if you can physically touch it, it is hardware; if you cannot, it is software. Promoted to a discipline, it sorts whole desks at once — and its edge cases teach more than its easy cases.",
          why: "The test is fast, needs no technical knowledge, and never fails. But its real value is the border it draws: the moment you must stop and think — is a song hardware or software? is the operating system hardware or software? — is the moment the two halves become truly distinct in your head, and every later idea (installing, updating, files, folders) stands on that distinction.",
          how: "Run it on a mixed desk. The keyboard: touch it — hardware. The letter you typed with it: cannot be touched — software (data, as the next concept separates). The screen: hardware. The picture on the screen: not hardware — it is light, produced by hardware obeying instructions. The operating system: cannot be touched — software. The machine itself: hardware. Now the two honest edge cases that sharpen the rule. First: a USB stick is hardware, but the files on it are software — the stick is the keeper's smallest form, the files are numbers saved on it; touch sorts the object, not its contents. Second: a shop's software box is hardware (cardboard, plastic), but what it carried — the instructions — is software; the box is just the keeper the numbers rode in on. When a thing and its contents sort differently, both answers are right, and saying both is full marks.",
          where: "Every purchase decision (the machine is hardware; what you download is software), every support conversation (the shop repairs hardware; the helpline reinstalls software), every version of the question what is this thing really?",
          connects: "Module 2 Chapter 1 planted the test for one part at a time; this chapter promotes it to the module's opening discipline. It also feeds forward: Chapter 2 of this module sorts software itself into its two families, and the touch test is the gate that question passes through — everything already sorted as software now divides again.",
        },
        {
          term: "Instructions and data — the recipe and the ingredients",
          what: "Inside the software half live two different things: instructions (the steps the machine obeys — the recipe) and data (the things the steps work on — the ingredients). A word processor is instructions; your letter is data. A music player app is instructions; the song file is data. Both are software — both cannot be touched, both are saved as numbers — but they play different roles.",
          why: "This is the distinction beginners blur most often, and it explains a dozen daily mysteries. Why deleting an app keeps your documents (the instructions were removed; the data was not — usually, and the usually is worth knowing). Why backing up matters (data is irreplaceable: your letter exists nowhere else in the universe; the app that reads it can be re-downloaded in minutes). Why updates feel safe (they replace instructions, and try hard not to touch data).",
          how: "The kitchen picture, one last time, then retired. Recipe: instructions — written once, followed many times, replaceable at the shop. Ingredients: data — unique to today's dish, bought or grown by you, gone if spilled. The test for any file: does the machine obey it or work on it? A song file: the player obeys the app, and works on the song — the song is data. A document: data. The app's own file: instructions. The line is not always razor-sharp — a spreadsheet's formulas are instructions living inside data — and honest computing says so; but for everything this course meets, the question does the machine obey it or work on it? sorts it correctly.",
          where: "Every save you will ever make: you are almost always saving data, not instructions. Every backup plan (Module 2 Chapter 4's 3-2-1 rule guards data first, for exactly this reason). Every decision about what to move to a new machine: data must travel; instructions can be re-fetched.",
          connects: "This distinction is Module 2 Chapter 4's backup rule, explained at last: the rule's first copy is the keeper's data; the second kind of media and the offsite copy exist because data is the irreplaceable half. It also feeds this module's later chapters: files and folders are data's housekeeping, and updates (Chapter 5) are instructions being replaced — with data carefully left standing.",
        },
        {
          term: "The two families — system software and application software",
          what: "All software sorts into two families. System software is the machine's own household: the operating system (the manager, introduced by name in Module 2) and its quiet helpers — the small programs that let the machine talk to its parts. Application software (apps, programs) is the guests' family: everything with a job of your choosing — write, browse, edit photos, message, play.",
          why: "The family line answers the beginner's deepest software question — who is in charge here? — and it is the module's next chapter entire. Meeting the line now, in one concept, means Chapter 2 can spend its whole length on the families' duties rather than their existence.",
          how: "Use the house picture from Module 2's last chapter. The system family lives in the house permanently: the operating system wakes the machine, feeds every part, keeps the queues, and never takes a day off. The application family are guests: they arrive (installed), stay while wanted (running, on the desk), and leave (closed or removed) — and a guest never redecorates the house; apps do not manage the machine, they ask the manager for what they need. One honest note on the word app: it is simply the modern word for application, and this course uses the two words interchangeably. Your machine's census: one operating system (maybe with a handful of quiet helpers) and dozens of applications — a household of one manager and many guests.",
          where: "Every machine you will ever own: the system family arrives with the machine and is managed by its maker; the application family arrives by your choice, one install at a time — the subject of this module's Chapter 5.",
          connects: "The manager was met by name in Module 2 (the part that hands instructions to the worker); this lesson gives its family name — system software — and its address: it lives on the keeper, and runs from the desk, like every program, but it runs first, always, and it is the program that opens all others. Chapter 2 of this module is the full study of both families' duties.",
        },
      ],
      figure: {
        file: "lit1_m3_ch1_fig1_halves.png",
        caption: "Figure 3.1 — The whole computer: the touchable half and the invisible half, sorted by the touch test.",
        reading: [
          "Reading the picture: the left panel (dark border) is the hardware half — everything the touch test can touch: the case and its residents (worker, desk, keeper — Module 2's Chapters 2, 3 and 4), the wall of ports, and everything outside the case. The right panel (orange border) is the software half — everything the test cannot touch: the operating system (the manager), the applications (the guests with jobs), and the files and settings (saved instructions and data).",
          "Read the arrows as the test itself: any object walks to the line between the panels, gets the question can I touch it?, and lands in its half. The edge cases live on the line: a USB stick (hardware) carrying files (software) — the object sorts left, its contents sort right; a software box — cardboard sorts left, the instructions it carried sort right.",
          "Use the picture as the module's first revision tool: cover one panel and recite its contents from memory, then the other. Both halves recited without a peek is the chapter's first certificate — and the map the next four chapters will keep returning to.",
        ],
      },
      exercise: {
        title: "Exercise — The desk sort",
        task: "Take the real desk your machine sits on (or imagine the family coffee table). List ten objects connected with your computer life — mix easy cases (keyboard, screen) with border cases (a song, a USB stick, the operating system, this book as a PDF, a printed page, the browser). Sort each into hardware or software by the touch test, and for any object whose contents sort differently from its object (the stick, the box), say both answers. Finish with the one-sentence definition of software from memory.",
        hint: "The test has one question: can you physically touch it? The border cases are where the learning lives — an object can be hardware while its contents are software, and saying both is full marks. The definition is four load-bearing words: instructions, saved, as numbers, obeyed.",
        solution: [
          "A sample sort, ten objects: keyboard — hardware (touch it). Screen — hardware. A song — software (data: the player works on it). USB stick — hardware, whose contents (files) are software — say both. The operating system — software (system family: the manager). A PDF of this book — software (data you read; the reader app is the instructions). A printed page — hardware (paper and ink — the touch test sorts it left even though it began life as data). The browser — software (application family: a guest with a job). The machine itself — hardware. Its power cable — hardware.",
          "Check the counts: on this sample, six hardware (keyboard, screen, stick, page, machine, cable) and four software (song, operating system, PDF, browser) — with the stick carrying software inside it, honestly noted. Your ten will differ; the discipline is the same, and the border cases said both ways are the marks that matter.",
          "The definition, from memory: software is instructions, saved as numbers, that hardware obeys. If your version kept all four ideas — the ordered steps, the being saved in advance, the switch-number language, the hardware doing the obeying — it is correct in any wording.",
        ],
      },
    },
  ],
};
