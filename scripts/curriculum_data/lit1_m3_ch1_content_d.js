// Course 1 (lit1) — Module 3 Chapter 1 content, part D: visual learning,
// practical application, common mistakes, guided practice.

module.exports = {

  visual: {
    intro: "Two pictures open the module. The first sorts the whole computer into its two halves — the touchable and the invisible — with the touch test at the join. The second walks the chapter's one journey: an app travelling from its file in the keeper, through the manager's copy to the desk, into the worker's hands, and out to the screen.",
    figures: [
      { number: "Figure 3.1", ref: "Lesson 1", note: "The two halves: hardware (the case and residents, the ports, everything outside) against software (the operating system, the applications, the files and settings), with the touch test at the join — and the border cases (a USB stick, a software box) that sort both ways." },
      { number: "Figure 3.2", ref: "Lesson 2", note: "From click to app: the keeper (the app's file, asleep), the desk (the instructions copied, ready), the worker (obeying, millions of times per second), the screen (the picture) — with the manager running beneath it all. Every app you have ever opened made this exact journey." },
    ],
    tables: [
      "One table supports this chapter: the two-halves sort in Guided practice — your own machine's census, hardware against software, with the border cases said both ways. It is the module's first worksheet, and every later chapter builds on the software half of it.",
    ],
  },

  practical: [
    "Every purchase decision: the touch test sorts what the shop is selling — the machine is hardware, what arrives afterwards is software, and the words included, trial, and subscription set the terms of the software half.",
    "The backup priority, finally explained: data is the irreplaceable half — your documents, photos, records — while instructions (apps, systems) can usually be fetched again. Point Module 2's 3-2-1 rule at the data first, and sleep better for it.",
    "The crash procedure, ready for the day it is needed: wait, reopen, restart, update, report — cheapest first. The app's file is safe on the keeper; the machine is fine; the panic is optional.",
    "The crowd management habit: a machine that slows with many apps open is crowded, not broken — close the guests you are done with, and the desk recovers instantly.",
    "The vocabulary for every future conversation: program, app, file, data, run, open, close, update, bug, crash — the words this module's next four chapters and every helpdesk you will ever phone use in every sentence.",
  ],

  mistakes: [
    { mistake: "Calling everything 'the computer' — the app, the system, and the machine all one thing.", why: "Before the two halves are named, one word covers everything, and every instruction ('restart the machine', 'update the app', 'the program crashed') lands on the wrong target. The blur is linguistic before it is technical.", fix: "Use the touch test as a speech habit for one week: before saying computer, ask which half you mean. The app? (software, a guest). The system? (software, the manager). The machine? (hardware, the touchable half). Speech sorts first; thinking follows the words." },
    { mistake: "Believing a running program is always alive somewhere inside the machine.", why: "Beginners picture programs as presences, always on. The truth is calmer: an unopened app is a file, asleep, doing nothing — and a closed app has simply gone back to its shelf. The mystery is smaller than feared.", fix: "Use the icon picture: an icon is a picture of a sleeping file. Click wakes it (the copy to the desk); closing returns it to the keeper. Once the file-and-shelf picture is in place, 'where did my app go?' answers itself: nowhere — it is on the shelf, where it always lives." },
    { mistake: "Confusing instructions with data — deleting an app and expecting the documents to vanish with it (or fearing to remove an app because the documents might go).", why: "The two live side by side on the keeper and open together on the desk, so beginners treat them as one thing. The recipe and the ingredients sit on the same shelf; that does not make them the same kind of thing.", fix: "Ask the one question: does the machine obey it or work on it? Obeyed — instructions, replaceable, removable without loss (mostly — see Chapter 5 for the honest details). Worked on — data, irreplaceable, the thing the 3-2-1 rule protects. Say the answer aloud when deleting anything, for a month; the distinction becomes permanent." },
    { mistake: "Treating a crash as hardware damage — the machine is dying, the shop is needed, panic all round.", why: "A crash is dramatic: the window vanishes, work may be lost, the moment feels physical. Since hardware failures are the familiar kind of breakage (a lamp that dies stays dead), the crash is read as a death.", fix: "Learn the three words exactly: bug (a mistake in the instructions — the maker's to mend), crash (a guest leaving abruptly — the manager clears the desk; the file is safe), freeze (a guest sitting silent — wait, then close). Then the ladder: wait, reopen, restart, update, report. Five steps, cheapest first; the first two cure nearly everything; the hardware was never hurt." },
    { mistake: "Expecting the machine to stay as bought — every changed menu and moved button is a betrayal.", why: "Physical goods are finished when sold; beginners transfer that expectation to software. When the instructions half changes after purchase (updates), the change reads as meddling rather than maintenance.", fix: "Expect change as the norm: software is the replaceable half, and its makers replace it — adding features, mending weaknesses, redesigning menus. The practical stance: read the notice before dismissing it, give a redesigned interface one honest week, and save the strong opinions for changes that break your actual work. Patience, not loyalty, is the skill." },
    { mistake: "Copying software freely because copying is free.", why: "The perfect-twin property makes copying effortless and exact, and effortlessness reads as permission. The property is real; the permission is a separate thing, written into the purchase's rules.", fix: "Hold two truths at once: software copies perfectly (a fact of numbers), and most software is sold with rules about who may copy it (a fact of purchase). The habit: copy freely what is offered freely, respect the rules on what is not, and teach the household the difference — the licence words (free, open, trial, subscription) are the labels that tell you which is which." },
  ],

  guided: [
    {
      title: "Activity 1 — The two-halves census (20 minutes)",
      text: "Take your own machine (and one other household device if you have it). Complete the table: six rows of hardware, six rows of software — name each, say which Module 2 chapter met it (or 'new this module'), and for software rows add the family (system or application). The first row of each half is a completed pattern.",
      tableNote: "Table 1 — My machine's two halves",
      headers: ["Half", "Item", "Where it comes from", "Family / notes"],
      widths: [14, 30, 26, 30],
      rows: [
        ["Hardware", "the screen", "Module 2, Ch. 5 (output)", "touch it — the test never fails"],
        ["Hardware", "(fill in)", "(fill in)", "(fill in)"],
        ["Hardware", "(fill in)", "(fill in)", "(fill in)"],
        ["Hardware", "(fill in)", "(fill in)", "(fill in)"],
        ["Software", "the operating system", "new this module (Ch. 1 preview; Ch. 3 in full)", "system family — the manager"],
        ["Software", "(fill in)", "(fill in)", "(fill in)"],
        ["Software", "(fill in)", "(fill in)", "(fill in)"],
        ["Software", "(fill in)", "(fill in)", "(fill in)"],
      ],
      tableAfter: "Read the finished table as your machine's honest census: a household of hardware (the machine and its peripherals — Module 2's territory) run by software (one manager and its guests — this module's territory). Keep the table: Chapter 2 deepens the software rows, and the census is the map both chapters draw on.",
    },
    {
      title: "Activity 2 — The icon walk (10 minutes)",
      text: "Open your machine's list of installed apps (the home screen or the applications menu). Walk it slowly, and for each app say aloud: 'a file on the keeper, asleep — a guest with a job.' Count the guests. Then open one app, close it, and reopen it — and narrate the journey's five stations both times (click, manager, keeper, desk, worker). The walk makes the file-and-shelf picture physical: your home screen is a photograph of shelves.",
    },
    {
      title: "Activity 3 — The vocabulary drill (15 minutes)",
      text: "Cover the terminology table. On paper, write easy-English definitions for: software, program, app, instructions, data, file, run, open, close, update, bug, crash. Then uncover and compare honestly — a definition is correct if it keeps the idea, whatever its wording. The words you missed are the words the next four chapters will lean on hardest; mark them, and reread their rows tonight.",
    },
  ],
};
