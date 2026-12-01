// Course 1 (lit1) — Module 3 Chapter 3 content, part E: independent
// exercises, revision summary, engineering connection, and the answer key.

module.exports = {

  exercises: {
    intro: "Nine questions, easy to hard. Two are narrations (the boot, the phone) — say them aloud or write them in full, because owning this chapter means telling the manager's story without the book. Answers are in the Answer Key at the end, kept separate as always: the attempt is the learning.",
    beginner: [
      { q: "B1. Define the operating system in both of its faces — the rights face and the platform face — with one sentence each.", hint: "Who holds the exclusive powers, and what do apps trust? The two faces answer two different questions beginners ask." },
      { q: "B2. List the five duties in order, with a one-line job for each, and say which three run all day.", hint: "Wake, share, catalogue, guard, deliver — the boot, the slices, the index, the gates, the front desk. The three running duties are the ones the working day never stops doing." },
      { q: "B3. Name the screen's four pieces of furniture and say whose each one is — then say what the taskbar is really showing you.", hint: "Desktop, window, taskbar, icons — the front hall, the frame, the ledger, the handles. Whose furniture is each? The ledger lists the seated guests." },
    ],
    intermediate: [
      { q: "I1. Narrate the boot's five steps in order, naming the owner of each step — then explain why a machine wakes faster from a solid-state keeper than from a spinning platter.", hint: "Power, self-check, the copy, the greeting, the face and the desk — the quiet services, the parts, the OS, the drivers, the household. The copy step is where the keeper's kind is felt.", },
      { q: "I2. A machine feels slow. The desk's arithmetic says 3,000 MB used of 8,000 MB, with 5,000 MB spare. Explain how it can be slow with room left, name the resource that is actually crowded, and give the free remedies in cost order.", hint: "Shelves and slices are two different resources — which one is thin here? The remedies: census, close, restart, in that order, all free.",
      },
      { q: "I3. Read this address aloud as a sentence and name each part: Documents, then Recipes, then 2026, then soup-methods-winter.docx. Then write the address a save dialogue should have been pointed at for a new file: a spring-cleaning checklist, meant for the family's Home shelf, for 2026.", hint: "Shelf, shelf, dated shelf, file — the read-aloud form is fixed. For the new address: name the shelves from the root down, and give the file a name with meaning and date-words." },
    ],
    challenging: [
      { q: "C1. Map the five duties onto a washing machine's chip — a concrete behaviour for each duty, however small — and then answer: which duty is almost absent, and why does that make an embedded household simpler than a phone's?", hint: "Wake, share, catalogue, guard, deliver — each with its cycle-programme behaviour. The catalogue duty is the thinnest; a machine with one purpose keeps few shelves and fewer guests, which is the whole difference." },
      { q: "C2. A friend says: 'I bought a new laptop, and the first thing I did was switch everything in the settings to how I like it — two hours, all the screens, everything changed.' Give the chapter's honest verdict on the method, name what the tour should have been instead (six stops, in order), and explain the rule that makes the tour work.", hint: "Change one thing, note it, walk away — why is an everything-at-once afternoon a diagnosis problem waiting to happen? The six stops have an order and a reason each." },
      { q: "C3. 'The machine asked for my password, so I typed it.' Write the family rule this sentence breaks, name the trick that wants exactly this moment, and describe the two checks the pause makes room for — then say where the guard's real messages come from.", hint: "The owner's-password pause; the trick wears the guard's own coat; the two checks are what began this, and whose face is asking; the real channels are the household's own screens, opened by us." },
    ],
  },

  revision: [
    "The operating system has two faces: the rights face (the one program holding the exclusive powers — desk, worker, parts) and the platform face (the promises apps are written against — files, screen, network, sound, time).",
    "The boot, in five owned steps: power (the quiet services), the self-check (the parts report ready), the copy (the OS moves from keeper to desk, because running happens on the desk), the greeting (drivers and parts shake hands), the face and the desk (the sign-on screen, then the front desk opens, and only then the guests).",
    "Sleep is the lighter wake — the household never fully left the desk — which is why the phone is instantly ready and its rare full boot feels strange. A solid-state keeper boots faster than a spinning platter: the copy is the step where the keeper's kind is felt.",
    "Multitasking is time-slices: the worker's attention split thousands of times a second, the active apps favoured, the household keeping the clock. Slow-with-room-left is real: the desk's shelves can be half empty while the slices are crowded — two different resources.",
    "The crowded-afternoon arithmetic: an 8,000 MB desk with roughly 3,000 MB of working materials in use leaves 5,000 MB spare — room on the shelves, and the slowness is in the queue. Remedies in cost order: taskbar census, close what is done (and the browser's extra pages), honest restart.",
    "The front desk's menu: files, screen, network, sound, time, the picker doors. The app asks by name; the household decides — and may refuse (another person's shelves, house-changing without the owner's password, a guest asking too often).",
    "The screen's furniture, owned: the desktop is the household's front hall; windows are the household's frames, filled by the guests; the taskbar is the guest ledger (who is seated, and the first place to look); icons are the catalogue's handles.",
    "The catalogue drawn: folders are shelves (shelves within shelves), files are named things on shelves, and a path is an address read as a sentence — Documents, then Family, then 2026, then the file. The search box asks the index directly; the catalogue never loses files, but a bad save dialogue misplaces them in plain sight.",
    "The settings rulebook, toured once: network, users, screen and sound, the backup utility's schedule (3-2-1, staffed), the update switches (on and automatic), the startup list (who deserves the morning seat) — then the tour's own rule: change one thing, note it, walk away.",
    "The guard's four arrangements: the lock screen (the door that locks itself), accounts (the walls inside the house — one per person), the admin question (house-changing work asks for the owner's password — read before typing), and the guard utility standing watch behind them all.",
    "The manager's idea is universal: the phone runs the five duties in pocket rooms (the albums are the catalogue in your hand; the lock screen the most-met door); the washing machine's chip runs them miniaturised — and a shared unlock on a family phone is a shared account, the walls missing.",
    "You inherit your household, then keep it: know its name and version (the support card), keep it current (the update screen), check your must-have guests live there (compatibility), and know who supports you. The chapter's spine, recited: halves, families, layers, the manager — then two real households (next chapter), then the guests' life-cycle (last).",
  ],

  engineering: [
    "FDE work (Forward Deployed Engineering): every deployment lands on a household we must know by name and version — the support card of this chapter is the first line of every deployment plan. Installing the company's guest on a client machine is the admin question met professionally: the pause, the reading, the rights granted knowingly — the same gate, higher stakes.",
    "Programming: an app is a list of requests to a front desk — 'written for a platform' means written against that household's promise list. The programming modules of this course take the learner to the other side of the desk, where the same handshakes are sent rather than received.",
    "Data work: paths are the analyst's filing discipline — a project's files on deliberate shelves with dated names can be found by a colleague at midnight, which is the whole point of the catalogue's rules. The search box is a friend to good namers and a rescue service to bad ones.",
    "AI and the manager: a model is a guest like any other — installed on the keeper, seated on the desk, served at the front desk — and the household's slice discipline is why a busy machine serves predictions slowly. The five duties explain the server room as they explained the homework hour.",
    "Your next step in this course: Chapter 4 walks two real operating systems — Windows and Linux — through exactly the duties and faces this chapter named. Nothing in Chapter 4 will be new in kind: two households, five duties each, two accents of the same job description.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "The rights face: the operating system is the one program holding the machine's exclusive powers — only it hands out desk space, only it slices the worker's time, only it speaks to the parts through the drivers.",
        "The platform face: the operating system is the set of promises apps are written against — files that open, screens that draw, networks that send, sounds that play — delivered at the front desk when asked. Together: the app asks by name; the household decides.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "The five duties: wake (boot the machine and prepare every part), share (split the desk and the worker among the running apps), catalogue (keep the keeper's index of every file), guard (the gates, the guests, the lock), deliver (serve every request at the front desk).",
        "The three that run all day: share, guard, deliver — the working day's continuous duties. Wake happens once at the start; catalogue is kept continuously but felt at every save; share, guard, and deliver never stop while the machine is on.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The furniture, owned: the desktop — the household's front hall; the window — the household's frame, filled by the guest (the frame is the household's, the content is the app's); the taskbar or dock — the household's guest ledger; the icons — the catalogue's handles, small pictures standing for files, folders, and programs.",
        "The taskbar is really the ledger of seated guests: each handle is a running program (or a pinned invitation), and the honest first check of every 'where did it go?' is right there — the guest is usually seated already, waiting to be called forward.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The five steps with owners: power — the quiet services (feeder, fans) start; the self-check — the parts report ready, no program yet in charge; the copy — the operating system moves itself from keeper to desk, because running happens on the desk; the greeting — each driver shakes hands with its part, and the household learns who is present; the face and the desk — the sign-on screen is drawn (the household's own face), you sign in, and the front desk opens for guests.",
        "The solid-state answer: the copy step is where the keeper's kind is felt — a solid-state keeper has no platter to spin and no head to travel (Module 2 Chapter 4), so the OS reaches the desk in seconds where the platter takes its time. The whole boot is a copy before it is anything else.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "The slow-with-room paradox: the desk's shelves (space for working materials) and the worker's attention (the time-slices) are two different resources — the arithmetic shows the shelves half empty (5,000 MB spare), but the slices are crowded: every seated guest takes turns, every switch costs a little, and a browser holding a dozen pages keeps a dozen conversations alive.",
        "The crowded resource: the worker's attention — the slice queue. The free remedies, in cost order: the taskbar census (who is seated?); close what is done (including the browser's unneeded pages — the biggest single slice-winner); the honest restart if the queues have tangled (every guest out, the desk cleared, a clean clock).",
        "The habit the answer builds: the first diagnostic is the census, not the storage screen — 'it has space left' and 'it feels slow' are both true, because shelves and slices are different things.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The address, read as a sentence: 'Documents, then the shelf Recipes, then the dated shelf 2026, then the file soup-methods-winter.docx.' The parts: Documents is a top shelf (the household's standard shelf), Recipes a shelf within it, 2026 a dated shelf for finding, and the file itself a named bundle of data at the end of the address.",
        "The new address: Home, then 2026, then the file spring-cleaning-checklist-2026 (or the family's matching wording) — the shelves walked from the root down, the file named with meaning and date-words, the shelf chosen deliberately so the file never needs to be searched for.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "The washing machine's five duties, each with its behaviour: wake — the machine wakes when powered, its cycle-menu face lighting; share — a small sharing, one programme at a time (one purpose, few guests), the chip serving its one job; catalogue — a thin catalogue: its programmes and counts, kept in a few shelves of settings; guard — the interlocks: the door that will not open mid-spin, the child-lock, the pause; deliver — the motor and valves driven on schedule, the requests of its one purpose served.",
        "The almost-absent duty: the catalogue — a one-purpose machine keeps few shelves and no guest list, which is the whole difference from a phone: an embedded household is simpler because it has one purpose and no guests to juggle, while the phone's household runs every family app the store can seat. The same five duties, scaled by purpose.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "The honest verdict: the energy was real and the method was wrong — a rulebook changed everywhere at once cannot be diagnosed, and the family that cannot say what changed cannot say what broke when something misbehaves next week. The tour is not a two-hour exploration but a deliberate six-stop walk.",
        "The tour, in order: the network (the wifi's name and password — the corridors named); the users (one account per person, passwords, the lock screen — the walls); the screen and sound (the easy rules, confidence first); the backup utility's schedule (3-2-1, staffed and forgotten); the update switches (on and automatic); the startup list (the auto-opening guests reviewed — who deserves the morning seat?).",
        "The rule that makes it work: change one thing, note it, walk away — the tour's record is the note, and every future 'what did we change?' is answered in one line instead of one argument.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "The rule broken: the owner's-password pause — 'when the machine asks for the owner's password, read what it says before typing.' The sentence's speaker typed at the guard's gate without reading what the gate was guarding, which is the only moment every trick needs.",
        "The trick: scareware and its coats — urgent colours, a FIX NOW, a 'your computer needs an update' — all designed to be clicked through the admin gate before thought. A frightened clicker hands the owner's password to exactly the thing the pause exists to question.",
        "The two checks the pause makes room for: is this something we began (an install we chose, a settings screen we opened)? and is the question coming from the household's own face (the settings, the guard utility's plain notification), not from a window that arrived shouting? The real channels: the household's own update screen and the guard utility's own notices — opened by us, plain in face, never urgent in colour.",
      ],
    },
  ],
};
