// Course 1 (lit1) — Module 3 Chapter 2 content, part A.
// Chapter: "System Software and Application Software" (Module 3 —
// Understanding Software). Chapter 2 of 5.
// Arithmetic in scripts/lit1_m3_math_check.py.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Understanding Software",
    chapter: "System Software and Application Software",
    coverTitle: "System Software and Application Software",
    coverMeta: [
      "Module 3 — Understanding Software · Chapter 2 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapter 1's two families; Module 2's whole machine",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 3, Chapter 2: System software and application software · FDE Academy",
    intro: {
      para: "Chapter 1 drew software's family line in a single concept: the household and the guests. This chapter gives that line its full lesson — the longest single idea of the module so far, and the one every later chapter leans on. What exactly does system software do all day? Who are its quiet members, and why does the machine need them? And what makes an application an application — what is a guest actually allowed to do in a house it does not own?",
      para2: "The answer arrives as a set of named duties. The household runs the house: it wakes the machine, shares the desk and the worker, keeps the keeper's catalogue, talks to every part through translators, and guards the gates against guests that misbehave. The guests do the jobs you actually bought the machine for: write, browse, edit, play, message. And between them runs one strict etiquette — the handshake — which every app you have ever used performs thousands of times an hour without your ever seeing it.",
      para3: "Three lessons carry the chapter. Lesson 1 studies the household: the operating system's day, the drivers' translations, the utilities' quiet services. Lesson 2 studies the guests: the great application families, how a program is born (written, translated, distributed), and the licence words — free, open, trial, subscription — that set the terms of ownership. Lesson 3 closes with the etiquette itself: the layers picture, the handshake, and what happens when a guest misbehaves — the household's discipline, which is also your machine's protection.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The household's members, the guests' families, and the etiquette words — the vocabulary of the next three chapters, which use it without redefining it.",
    workedIntro: "The worked examples make the family line do real work: a startup narration that names every household member as it wakes, an app-store page read for its licence words and family placement, and one print job traced through all four layers with the handshake made visible.",
  },

  objectives: [
    "Say what system software is in one sentence, and name its three kinds of member: the operating system, the drivers, and the utilities.",
    "List the operating system's daily duties — wake the machine, share the desk and the worker, keep the keeper's catalogue, guard the gates — and match each duty to the Module 2 part it manages.",
    "Explain what a driver is and why the machine needs one translator per part, and say what 'installing a driver' means when a new part arrives.",
    "Name the four great application families — productivity, communication, creativity, entertainment — and place any app you meet into one of them.",
    "Describe how a program is born — written in code, translated to numbers, distributed, installed — and say which steps are the programmer's and which are the machine's.",
    "Read an app's licence words — free, open source, trial, subscription, paid — and say what each means for what you own and what you may do.",
    "Draw or recite the four layers — user, applications, system software, hardware — and narrate one request's journey down and one result's journey up.",
  ],

  familiar: {
    paras: [
      "Think of a hotel — a well-run one. The building, the lifts, the plumbing, the kitchen equipment: that is the hardware, Module 2's territory. The guests, with their own reasons for travel — the writer working on a novel, the family on holiday, the salesperson preparing a pitch: those are the applications, each with a job of their own choosing.",
      "But between the building and the guests stands the staff: the manager who never sleeps, at the front desk from opening to closing; the porters and technicians who keep each room's equipment talking to the building's systems; the quiet cleaners and inspectors whose work you only notice when it stops. That staff is the system software — the household this chapter studies. The guests never run the hotel; they ask. The staff never takes a holiday; it runs the house. And the whole arrangement works because every request and every service passes through the front desk — the handshake this chapter makes visible.",
      "One more likeness worth keeping: a hotel's staff is hired by the building's owner, not by the guests. You do not choose your machine's operating system the way you choose your apps — it arrives with the machine, one per machine, and the guests you invite must be guests that household knows how to host. That single fact — one household, many possible guests — explains app stores, compatibility questions, and the chapter's closing etiquette, and it is why this course teaches the household before it teaches the installing.",
    ],
    transition: "We begin with the household itself: who is in it, and what each member does all day.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The household: system software at work",
      paras: [
        "System software is the machine's household: the family of programs that runs the house — the machine itself — rather than any job of yours. Chapter 1 named the family in preview; this lesson walks it member by member: the operating system at the centre, the drivers as the household's translators, and the utilities as its quiet helpers. By the end, the machine's whole day — from the moment you press the power button to the moment you close the lid — will be narratable, member by member.",
      ],
      concepts: [
        {
          term: "The operating system — the manager's full job description",
          what: "The operating system (OS) is the one system program that runs the whole machine from wake to sleep: it starts at power-on before any app can open, and it is the last thing running at shutdown. One per machine, chosen by the machine's maker, permanent as the hardware it manages.",
          why: "Chapter 1 met the manager as a name; this course's later chapters (operating systems, Windows and Linux, installing apps) are all studies of this one program's work. A beginner who can say what the OS actually does — in duties, not in mystery — holds the key to every settings screen, every update notice, and every compatibility question they will ever meet.",
          how: "The duties, five of them, each managing a Module 2 part. Wake: the OS copies itself from keeper to desk at power-on and prepares every part — the first and biggest program to wake (which is why the machine's opening minute is the OS's, not yours). Share: it splits the desk (RAM) and the worker's attention among all running programs, many times per second — the juggling of Chapter 1's crowd, performed by the household as its daily bread. Catalogue: it keeps the keeper's index — every file's name and shelf — which is why files can be found, moved, and renamed without any app's help. Guard: it opens the gates for the programs you choose and watches them; a misbehaving guest is the OS's to stop, and the machine recovers because the household stands outside the guest (Chapter 1's crash story, now with its hero named). Deliver: it hands each app its requests — desk space, worker time, files, screen lines, network roads — through the handshake this chapter's third lesson makes exact. The next chapter of this module gives the OS its own full study; these five duties are the preview that makes that chapter readable.",
          where: "Every machine that runs anything: phones, laptops, consoles, cars, washing machines — wherever programs need a house to run in, the household is there first, wakes last, and manages everything between.",
          connects: "The manager was introduced in Module 2 (the part that hands instructions to the worker), named as system software in Chapter 1, and now holds a five-duty job description. Module 1's four stages reappear as the duties' territory: input gates, the worker's time, the desk's space, the keeper's shelves — the OS is the four stages' regulator.",
        },
        {
          term: "Drivers — one translator per part",
          what: "A driver is a small system program that teaches the operating system how to talk to one specific piece of hardware: the printer's driver, the screen's driver, the touchpad's driver. The household keeps one translator per part, and no part speaks to the machine except through its translator.",
          why: "Module 2 named the parts; this concept explains how instructions reach them. Hardware parts are made by thousands of makers, each with internal languages of their own — and the OS cannot hold every language ever invented. So the makers ship translators with their parts: the driver knows the part's language on one side and the household's language on the other, and translates every request and every report between them.",
          how: "Watch the arrangement work. A new printer arrives: you plug it in (a port from Module 2's wall), and the OS notices a new resident at that door. The printer's maker supplied its driver — on a disc, or more commonly today, fetched from the maker automatically. Once the driver is installed (a small copy of instructions into the household's service quarters), the printer becomes usable by every app on the machine — because no app talks to the printer; apps talk to the household, and the household's translator talks to the printer. Two honest notes from daily life: 'installing the driver' is the single most common companion step of 'connecting new hardware', and when a part misbehives — the screen flickers, the wifi fades — updating or reinstalling its driver is the household's own first remedy, exactly as Chapter 1's update story promised.",
          where: "Every part of every machine: screens, keyboards, touchpads, wifi radios, printers, cameras, graphics cards — dozens of translators, each serving one part, most working silently for years.",
          connects: "Drivers complete Module 2's port wall story: the ports are the doors; the drivers are the household's translators standing behind them. And they preview this module's Chapter 5 (installing applications): a driver is installed exactly as an app is — copied to the keeper, registered with the OS — except it joins the household's service staff rather than the guest list.",
        },
        {
          term: "Utilities — the quiet helpers",
          what: "Utilities are small system programs that maintain the machine: the backup tool that copies your files to safety, the clean-up tool that clears the keeper's clutter, the checking tool that inspects the drive's health, the security tool that watches for hostile programs. They do no job of yours; they keep the house in order so that your jobs run well.",
          why: "Beginners meet utilities as icons with boring names and postpone them for years — and then meet them again, urgently, the day something fails. Knowing the utilities' role in advance turns them from clutter into a maintenance habit: the household's own staff for the machine's own health, already installed and mostly already scheduled.",
          how: "Meet the four common helpers and their one-line jobs. The backup utility: copies your data (the irreplaceable half — Chapter 1's rule) to another keeper, on a schedule you can set and forget; it is Module 2 Chapter 4's 3-2-1 rule, staffed. The clean-up utility: finds the keeper's clutter — old temporary files, emptied downloads — and clears shelf space; run it when the keeper feels full. The checking utility: reads the keeper's surfaces for early trouble and reports the drive's health; run it monthly as a habit. The security utility: watches programs for hostile behaviour and files from unknown sources; it is the household's guard, and this course's safety module gives it a full chapter. Together they form the machine's maintenance calendar — and the honest note: most are already scheduled by the OS, quietly, in the background; your work is knowing they exist and checking their settings once, not running them daily.",
          where: "Every machine's settings or system folder: named differently by each household (the names are the maker's; the jobs are universal), scheduled silently, available always.",
          connects: "Utilities are the bridge between this module and the course's coming safety module: backup, update, and guard are the safety reflexes, and the utilities are where those reflexes live. They also complete the household's org chart: one manager, many translators, a staff of quiet helpers — the full family that Figure 3.3 draws.",
        },
        {
          term: "The household's shape — why one manager, never two",
          what: "System software has a strict shape: one operating system per machine, at the centre; its drivers around it, one per part; its utilities as the service staff. Applications surround the household but never join it: the guests stand outside the front desk, always.",
          why: "The shape is not tradition; it is necessity. Two managers cannot share one desk and one worker — each would believe the machine was its own, and the queues would tangle within seconds. One household per machine is the design decision that makes everything else work: it is why an app cannot take over the machine (the household outranks it), why removing an app never damages the machine (the household stands), and why 'which operating system?' is the first question of every software conversation.",
          how: "Read the shape off Figure 3.3. At the bottom, the hardware — Module 2's machine. Standing on it, the household: OS at the centre, drivers and utilities in its service ring. Around the household, the guests — the application families of Lesson 2 — each connected to the household and to nothing else: no guest-to-guest corridors, no guest-to-hardware shortcuts. The etiquette this picture teaches is the chapter's closing lesson: every request a guest makes passes through the front desk, and every service the hardware renders passes back through it. One manager, many guests, all requests through one door — the machine's whole constitution in one picture.",
          where: "Every machine you will ever own, and every one you will ever advise on: the shape is universal, whatever the household's name — Windows, macOS, Linux, Android, iOS.",
          connects: "The shape previews the module's remaining chapters: Chapter 3 studies the OS at the shape's centre; Chapter 4 walks two real households (Windows and Linux) through this exact diagram; Chapter 5 studies the guests' life-cycle — how they arrive at the door, are seated, and are shown out. The figure is the module's second map; the first was Module 2's machine.",
        },
      ],
      figure: {
        file: "lit1_m3_ch2_fig1_family.png",
        caption: "Figure 3.3 — The two families: the system household (operating system, drivers, utilities) and the application guests, standing on the hardware.",
        reading: [
          "Reading the picture: the bottom strip is the hardware — Module 2's machine, the touchable half everything stands on. The centre box (teal) is the system household: the operating system at its heart, the drivers as its ring of translators, the utilities as its quiet helpers. The four orange boxes around it are application families — guests, each with jobs of your choosing, each connected to the household and to nothing else.",
          "Trace the connections: every guest's line runs to the household, never sideways to another guest and never downward past the household to the hardware. That is the chapter's etiquette drawn as geometry — no guest serves another guest, and no guest touches the machine directly.",
          "Use the picture as a sorting drill: name any program you know, and place it — inside the household (which member?), or among the guests (which family?). A printer's driver: household, translators' ring. A word processor: guest, productivity. The backup tool: household, helpers. The game: guest, entertainment. Ten placements without hesitation is this lesson's certificate.",
        ],
      },
      exercise: {
        title: "Exercise — The household census",
        task: "Take your own machine (or the family's shared one). Find, without uninstalling anything: the operating system's name and version (usually in a settings or 'about' screen); one driver it uses (settings often list them under 'devices' or 'printers'); one utility by its job (backup, clean-up, checking, security — whatever your machine calls it). Then, from memory, list the household's three kinds of member and the OS's five duties.",
        hint: "The census needs three finds: the manager's name (the biggest and easiest), one translator (look behind any device or printer), one helper (look for backup or clean-up). Then the recitation: manager, translators, helpers; and wake, share, catalogue, guard, deliver.",
        solution: [
          "A sample census, on a common laptop: the OS is named in Settings, under 'About' or 'System' — its name and version number are shown together (the version matters: 'the same OS, three years older' is a different house). A driver: Settings' devices list shows the printer, and its entry offers both 'properties' and 'update driver' — the translator, standing behind the door. A utility: the same Settings offers a backup tool with a schedule — the helper, already staffed.",
          "The recitation: the household's three kinds of member — the operating system (the manager, one per machine), the drivers (one translator per part), and the utilities (the quiet helpers: backup, clean-up, checking, security).",
          "The OS's five duties: wake (copy itself to the desk at power-on, prepare every part), share (split the desk and the worker among running programs), catalogue (keep the keeper's index of every file), guard (open the gates, watch the guests, stop misbehaviour), deliver (hand each app its requests through the front desk). If your recitation kept all five duties and all three members, the household is yours — and the next two lessons only add the guests and the etiquette.",
        ],
      },
    },
  ],
};
