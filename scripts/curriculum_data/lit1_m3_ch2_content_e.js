// Course 1 (lit1) — Module 3 Chapter 2 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard. Several are narrations — say them aloud or write them in full, because the mark of owning this chapter is telling its stories without the book. Answers are in the Answer Key at the very end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define system software in one sentence, and name its three kinds of member with each one's job.", hint: "The household that runs the house: a manager, a ring of translators, and quiet helpers — one per machine, one per part, a small staff of maintainers." },
      { q: "B2. Name the four application families, and place: a spreadsheet, a messaging app, a video cutter, and a game.", hint: "Write, count, present; talk; make; play — which shelf holds each of the four programs?" },
      { q: "B3. What does a driver do, and what does 'installing a driver' mean when a new printer arrives?", hint: "One translator per part: it speaks the part's language and the household's, both ways. New part, new translator — from the part's maker, into the household's service quarters." },
    ],
    intermediate: [
      { q: "I1. List the operating system's five duties, and match each duty to the Module 2 part it manages.", hint: "Wake, share, catalogue, guard, deliver — against the keeper, the desk and the worker, the keeper's shelves again, the gates, and the front desk's own deliveries." },
      { q: "I2. Explain the licence words — free, open source, trial, subscription, paid — with the honest consequence of each for what you own and how long it works.", hint: "Two no-payment words (one publishes the recipe), a tasting portion, a rent model, and a classic purchase — what happens to each after a year of no payments?" },
      { q: "I3. Trace the print job's handshake through the four layers in both directions — then say what the app never does, and why that is why printing works at all.", hint: "Click, app prepares, manager queues, driver translates, printer prints — then the report climbs back. The guest never delivers; the household does." },
    ],
    challenging: [
      { q: "C1. A machine's apps are slow, and its owner says 'the computer is dying'. Using the layers picture and the household's discipline, give the diagnosis procedure in cost order — and say which finding at which layer would prove the owner right after all.", hint: "Four free questions, top down: does the app respond? is the machine crowded? does the household itself respond? do the parts report errors? The owner is right only if a specific floor is honestly broken — which one, and what would it look like?" },
      { q: "C2. Your household must choose: a rented office suite (subscription, monthly), a one-time paid suite, or an open-source suite — for a family that writes letters monthly, budgets quarterly, and presents once a year. Choose and defend, using the licence lens and the budget question, and name the two safety checks either way.", hint: "How often is 'how much': match the payment model to the use rhythm. Then official source and licence-read-before-download — the two checks that ride with every install, whatever the choice." },
      { q: "C3. The chapter's three pictures — the two halves (Ch. 1), the two families, the four layers — are one story. Tell it: which picture contains which, and what each adds; then place into all three pictures: a printer's driver, the browser, the operating system, and your photographs.", hint: "Halves split the machine, families split the invisible half, layers stack the software half on the hardware — each picture a finer cut of the one before. Place each of the four things in all three pictures, and note which one lands differently at each level of the story." },
    ],
  },

  revision: [
    "System software is the machine's household: the programs that run the house — the operating system (the manager, one per machine), the drivers (one translator per part), and the utilities (quiet helpers: backup, clean-up, checking, security).",
    "The OS's five duties: wake (copy itself to the desk at power-on, prepare every part), share (split the desk and the worker among running programs), catalogue (keep the keeper's index of every file), guard (open the gates, watch the guests), deliver (hand each app its requests through the front desk).",
    "Drivers translate: no app talks to hardware; apps talk to the household, and the household's translator talks to the part. 'Installing new hardware' almost always means installing its driver — from the part's maker, at the official source.",
    "Utilities are the household's staff: backup (the 3-2-1 rule, staffed), clean-up (shelf space reclaimed), checking (the drive's health, monthly), security (the guard). Mostly already scheduled — your work is knowing they exist and checking their settings once.",
    "The household's shape is a constitution: one manager, never two; guests outside the front desk, always. The household outranks every guest — the machine's protection in one sentence.",
    "Applications sort into four families: productivity (write, count, present), communication (message, mail, call — the browser at work), creativity (edit, compose, cut), entertainment (play, watch — the heaviest demands on the machine).",
    "Every program is born the same way: written as code, translated to machine numbers (compiled in advance or interpreted as it runs), bundled for travel, installed onto the keeper and registered with the household.",
    "Licence words set the terms: free (no payment), open source (no payment, recipe published — public eyes, and Linux among its champions), trial (free a while, then narrows), subscription (works while you pay), paid (one payment, that version keeps working). Budget question: how often do you use it?",
    "Compatibility is the household question: bundles are translated per operating system, so check the program's page for your OS before any install — and remember the browser, the great everywhere-program, carries much of daily work across household borders.",
    "The four layers — you, applications, system software, hardware — with two rules: requests descend, results ascend, and no layer is skipped. Every click, save, note, and pixel is a handshake: app asks, household delivers, hardware does, and the report climbs back.",
    "The household's discipline: throttle a greedy guest, clear a frozen one (desk reclaimed, file safe on the keeper), reset the house (restart) when the queues tangle. A guest can waste time and lose its own work; it cannot harm the house — the constitution's promise.",
    "Every computer problem is a handshake interrupted at a layer: four free questions — does the app respond? is the job queued? does the machine see the part? does the part report an error? — before any money, any shop, or any panic.",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): deployments are handshakes at scale — our engineers install guests (the company's programs) into households (client machines) whose layers must be respected at every step. The layers picture is the deployment checklist's skeleton: the app asks, the household delivers, and a failed install is diagnosed floor by floor, exactly as this chapter's print job was.",
    "Programming: the birth story is the programmer's daily reality — code, translation, bundling, distribution. The choice between compiling (fast, in advance) and interpreting (flexible, at run time) is a real engineering trade-off, and the course's later programming module takes the learner onto that side of the keyboard.",
    "Open source in industry: Linux (this module's Chapter 4) runs much of the world's infrastructure precisely because its recipe is public — public eyes, public improvements, and no single owner's permission needed. The openness tradition the licence lens met as a trust argument is, at industry scale, the backbone of the internet's plumbing.",
    "Support and security: every helpdesk conversation is a layers conversation — 'which floor is the trouble in?' — and the guard utility's work (watching programs for hostile behaviour) is the household's discipline applied to hostile guests rather than clumsy ones. The course's safety module builds directly on this chapter's etiquette.",
    "Your next step in this course: the household and its guests are named, and the etiquette is drawn. Chapter 3 opens the household's own door — the operating system in full: its five duties examined one by one, its faces (the screens you actually see), and the questions to ask of any OS you meet, Windows, Linux, or whatever comes next.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "System software is the machine's household: the family of programs that runs the machine itself rather than any job of yours.",
        "Its three kinds of member: the operating system — the manager, one per machine, running the house from wake to sleep (wake, share, catalogue, guard, deliver); the drivers — one translator per part, speaking the hardware's language and the household's, both ways; the utilities — the quiet helpers that maintain the machine (backup, clean-up, checking, security).",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The four families: productivity (the office family — write, count, present), communication (the talking family — message, mail, call), creativity (the making family — edit, compose, cut), entertainment (the playing family — games, films, leisure browsing).",
        "The placements: spreadsheet — productivity (counting is its family's heart). Messaging app — communication. Video cutter — creativity. Game — entertainment.",
        "Full marks place all four without hesitation; bonus honesty: the browser's family placement is the interesting one — it works as communication (mail, messages, pages) and plays as entertainment, which is why it is the most-used guest on most machines.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "A driver is a small system program that teaches the operating system how to talk to one specific piece of hardware: it translates the household's requests into the part's own language, and the part's reports back. One translator per part — the printer's driver serves the printer; the screen's, the screen.",
        "When a new printer arrives: you plug it into a port; the OS notices the new resident at that door; the printer's driver is fetched — from the maker, at the official source — and installed (copied into the household's service quarters and registered); from that moment every app on the machine can print, because no app talks to the printer — apps talk to the household, and the household's translator talks to the printer.",
        "The same story explains the remedy when a part misbehives: update or reinstall its driver — the household's own first move for troubled hardware.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The five duties, each matched to its part: Wake — copying the OS from keeper to desk at power-on and preparing every part (the keeper's shelves and every part's readiness; the desk receives the household first). Share — splitting the desk (RAM) and the worker's attention among all running programs (the desk and the CPU of Module 2's Chapters 2 and 3). Catalogue — keeping the keeper's index: every file's name and shelf, so files are found and moved without any app's help (the drive's organization, Module 2 Chapter 4's territory). Guard — opening the gates (the input machinery of Module 2 Chapter 5) for the programs you choose, watching them, and stopping misbehaviour. Deliver — handing each app its requests through the front desk: desk space, worker time, files, screen lines, network roads (every part, on request).",
        "Full credit matches all five duties to parts by name — the deeper point being that the OS's job description is Module 2's machine map, regulated: the duties are the four stages of Module 1, staffed.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The licence words, with their honest consequences: Free — no payment, full program, works forever; you own the right to use, granted freely. Open source — no payment, and the source code (the recipe) is published: anyone may read, check, and improve it; works forever, with public eyes on it. Trial — free for a set period, then the program stops or narrows until you pay; you own the tasting, and the expiry arrives on schedule whether or not you decided. Subscription — the program works while the payments run (monthly or yearly); you own no version, you rent the numbers, and stopping payment stops the work (usually gently: files stay readable). Paid (one-time) — one payment, and that version is yours to keep working forever; new versions are new purchases.",
        "The one-year question, answered per word: free and open source — still working; trial — long expired (the charge or the narrowing came at day 15 or whatever the offer said); subscription — stopped working the month the payments stopped; paid — still working, the version you bought.",
        "The budget question that rides with the words: how often do you use it? Rent pays for daily use; occasional use wants the no-payment shelf — and every trial gets its expiry written down the day it starts.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The descent: You — the click; the request is born. The app — the document program prepares the page: a complete description of what should print; its work ends there. The household — the OS checks the print queue, finds the printer's driver, and the driver translates the job into the printer's own commands; the household drives the job out the port. The hardware — the printer reads the commands, pulls the paper, lays the ink.",
        "The ascent: the printer reports 'done' (or its error); the report climbs to the household; the household tells the app; the app shows you the confirmation. Four floors down, four floors up, one job.",
        "What the app never does: touch the printer — no guest reaches past the front desk. And that is why printing works at all: the app needs to know nothing about printers (thousands of makers, many languages), because the household's translator handles the part's own language. One etiquette rule, and every app can print to every printer the household hosts.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The procedure, in cost order — four free questions, top down, before any money. Question 1 (the app floor): is it one app that is slow, or all of them? One slow app is a guest problem — its floor; close and reopen it. Question 2 (the crowd): how many apps are running? A crowded desk is the most common 'dying computer' there is — close the guests you are done with, and the machine recovers instantly. Question 3 (the household floor): does the machine itself respond — do the menus open, does the pointer move? A household that responds but slowly is a crowded or cluttered house (startup guests, a full keeper); a household that barely responds is the restart's case — the queues have tangled. Question 4 (the foundation): do the parts report errors — strange sounds, a flickering screen, files failing to save? These are hardware symptoms, Module 2's territory, and the shop's conversation.",
        "The finding that would prove the owner right: honest trouble at the foundation — files failing to save (the keeper failing), the machine failing to wake (the quiet services), repeated part errors at Question 4. The layers teach the odds along with the method: trouble lives at the top (crowded desks, frozen guests) far more often than at the bottom — 'the computer is dying' is usually 'the house is crowded', and four free questions tell the difference before any shop is paid to agree.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The rhythm, counted honestly: letters monthly, budgets quarterly, presentations once a year — the family's use is occasional, roughly eighteen working sessions a year. The budget question's answer: occasional.",
        "The choice, matched to the rhythm: the subscription rents daily-use tools — and this family's use is not daily, so the rent model pays for idle months. The one-time paid suite is honest for steady use but spends the most money up front for those eighteen sessions. The open-source suite matches the rhythm exactly: the family's three jobs (write, count, present) are the no-payment shelf's oldest, best-served territory — free forever, no renewal to forget, and the published recipe's public eyes as a trust argument. Choose the open-source suite, and revisit only if the family's rhythm changes (a member starts editing documents daily, say — then rent or buy becomes worth the arithmetic).",
        "The two safety checks either way: official source only (the project's own official page — never a 'free version' of the paid suites from a strange site, which is the oldest trick); and licence read before download (know the terms — even free software carries its rules, and knowing them is part of the citizenship this course teaches).",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The one story, told in three cuts: the two halves (Chapter 1) split the whole computer into the touchable (hardware) and the invisible (software); the two families (this chapter) split the invisible half into the household (system software) and the guests (applications); the four layers (this chapter's close) stack the cuts into a working order — you on top, the guests beneath you, the household beneath them, the hardware at the foundation. Each picture is a finer cut of the one before, and the layers are where all the cuts finally meet: requests descend through them, results ascend, and no layer is skipped.",
        "The four placements, picture by picture. The printer's driver: two halves — software (cannot be touched); two families — system software, the translators' ring; layers — system software floor, translating for the foundation beneath it. The browser: two halves — software; two families — application, the communication shelf (doubling as entertainment); layers — applications floor, the most-used guest. The operating system: two halves — software; two families — system software, the manager itself; layers — system software floor, the front desk every request passes. Your photographs: two halves — software, and data at that (the machine works on them, not obeys them); two families — neither: data belongs to no family, it is the guests' material; layers — they live on the hardware floor's keeper, are worked on at the applications floor, and never act on any floor at all.",
        "The placement that lands differently at each level is the photographs — hardware's shelves, applications' material, no family, no instructions: the pictures are the one item of the four that is data, and placing them correctly in all three pictures is the proof that the three cuts are held as one story. The sentence to keep: halves split, families sort, layers stack — and everything you will ever meet on a computer has an exact place in all three.",
      ],
    },
  ],
};
