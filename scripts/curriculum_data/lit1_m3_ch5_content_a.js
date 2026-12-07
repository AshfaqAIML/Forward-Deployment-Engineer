// Course 1 (lit1) — Module 3 Chapter 5 content, part A.
// Chapter: "Installing, Updating and Removing Applications" (Module 3 —
// Understanding Software). Chapter 5 of 5 — the module closes.
// Arithmetic in scripts/lit1_m3_math_check.py (keeper space 46-2=44).

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 3,
    module: "Module 3 — Understanding Software",
    chapter: "Installing, Updating and Removing Applications",
    coverTitle: "Installing, Updating and Removing Applications",
    coverMeta: [
      "Module 3 — Understanding Software · Chapter 5 of 5 — module close",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-4 — the families, the manager, the households",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 3, Chapter 5: Installing, updating and removing applications · FDE Academy",
    intro: {
      para: "The module's idea has been built with care: software is instructions saved as numbers; the two families run the machine and do your jobs; the layers and the handshake govern everything; the manager keeps five duties and wears four faces; two real households do the same work in different accents. This closing chapter hands the reader the craft that all of it was building toward — the guests' life-cycle: how a program is installed properly, how it is kept mended, and how it leaves cleanly.",
      para: "The craft is the module's gift because it is the one part of computing the family performs weekly, with real consequences and real tricks waiting. Every idea from Chapters 1-4 is used here at full strength: the official-source reflex, the licence words, the compatibility check, the keeper's room, the admin question, the owner's pause, the household's own channels — assembled at last into three small ceremonies and one quarterly habit.",
      para2: "And the chapter's promise from Chapter 4 holds throughout: one craft, either household. The ceremonies are walked once in general form, once in each accent where the accents differ, and the checks — the real craft — travel whole.",
      para3: "Three lessons carry the chapter. Lesson 1 seats a guest: the ceremony's general form, the two right doors against the wrong doors, the four pre-install checks, and the first run's permission asks. Lesson 2 keeps the household and its guests mended: why updates exist, the queue's order (household first), the restart's honest role, the official channel against the fake-update trick, and the rhythms and the audit. Lesson 3 shows a guest out properly, sweeps what stays behind, keeps the guest list honest with a quarterly hour — and then closes the module: the software half of the machine, fully mapped from halves to families to layers to the manager to two households to the family's own hands.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The life-cycle's ceremonies and their checks — the doors, the queue, the channel, the audit, the receipt — are the working vocabulary this module ends with, and the course's coming modules will assume them all.",
    workedIntro: "The worked examples run the life-cycle whole: a photo editor seated from start to finish with the keeper's arithmetic; an update evening with three banners, ordered and honoured; and an expired trial's uninstall, done so cleanly that the family's photographs were never at risk.",
  },

  objectives: [
    "Narrate the install ceremony in general form — fetch from a right door, the household copies the bundle to the keeper, registers it, draws the icon — naming who does each part (you fetch; the household seats).",
    "Tell the two right doors from the wrong doors: the household's own store and the maker's own site against the strange 'free download' and the urgent FIX-NOW.",
    "Run the four pre-install checks every time: official source, licence read, household matched, room on the keeper — and the keeper's arithmetic done, not guessed.",
    "Read the first run's permission asks honestly: grant what the job needs, refuse what it does not, and keep the receipt (source, licence, date).",
    "Explain why updates exist (errors mended, holes closed, abilities added), the queue's order (household first, guests after), and the restart's honest role in finishing a mend.",
    "Tell the official update channel from the fake-update trick, and set the rhythms: automatic where offered, the quarterly walkthrough, and the yearly subscription audit beside it.",
    "Remove a guest properly at the settings' list — never by deleting folders — decide its data's fate first, and keep the guest list honest with the quarterly hour.",
  ],

  familiar: {
    paras: [
      "Back at the hotel of Chapters 2 and 3, three ceremonies happen at the front desk, and only there. Arrival: a guest books, is checked in by the manager, given a room, and entered in the ledger — the guest never builds their own room, and the hotel never lets a stranger carry luggage straight up the back stairs. The stay: sheets are changed and small faults mended on the manager's schedule — the guest never rewires the hotel's electrics, and the hotel's own fire doors are inspected before any guest's furniture. And checkout: done at the desk, politely and completely — the room is cleared from the ledger, the bed and the towels are reclaimed, and the guest's own luggage leaves with the guest.",
      "Now the same hotel with its three kinds of arrival, honestly named. The proper arrivals: guests who book at the hotel's own desk or through the company's official channels — checked, known, welcome. The arrivals to refuse: the stranger in the street offering 'a cheaper room upstairs, no questions' — no such room exists in the ledger, and the offer is not hospitality. And the arrivals that need watching: a new guest asking, at check-in, for keys to the kitchen, the accounts office, and every other guest's rooms — the desk grants what the stay needs and refuses the rest, whatever the asking form says.",
      "One likeness finishes the picture: the hotel that never inspects its rooms and never mends its doors is the hotel where the faults accumulate in the dark. The update evening is the manager's own maintenance round — the household's mends first, the guests' after — and the family that postpones every restart is the hotel running on fraying wiring. The life-cycle is not three chores; it is the housekeeping that makes every other chapter's comfort possible.",
    ],
    transition: "We begin with the first ceremony: seating a guest, properly, through the right doors.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Installing: seating a guest properly",
      paras: [
        "Chapter 2 told the birth story — written, translated, bundled, installed — and left the last step for this chapter. Now it is the family's craft: the ceremony's general form, the doors it is done through, the checks that guard it, and the first run's polite questions. The lesson's shape is Figure 3.9, and its rule is the first sentence of the familiar example: everything happens at the front desk, and nothing comes up the back stairs.",
      ],
      concepts: [
        {
          term: "The ceremony, in general form",
          what: "Installing is the household seating a guest: you fetch the bundle from a right door; you run the ceremony's fetch-and-open steps; and the household does the seating — copies the bundle onto the keeper's program shelves, registers the guest in its catalogue, and draws the icon, the handle you will call the guest by. One division of labour covers it: you choose and fetch; the household seats.",
          why: "Beginners imagine installing as 'putting a program onto the computer', which hides the division and leads to the classic error — dragging a program's file somewhere by hand, and believing that is installing. Knowing the household does the seating (copy, register, draw) explains what the ceremony is for, why it needs the admin question (house-changing work — the owner's blessing, Chapter 3's gate), and why deleting a folder later undoes none of it (Lesson 3's subject, seeded here).",
          how: "Walk the general form once, then name its two accents. The general form: the bundle is fetched from a right door; the ceremony is begun (a run, a click, a tap — the door's local furniture); the household asks its gate's question where house-changing work begins (the owner's pause, honoured); the copy is made to the program shelves; the registration is entered (the catalogue gains the guest's name — which is why the settings' apps list can find it later); the icon is drawn; and the guest may be called. The two accents from Chapter 4, met again: the Windows way — the family fetches an installer file from the maker's site and runs it, and the installer is itself a small program that performs the seating with the household's blessing; the Linux and phone way — the household's own store fetches and seats in one motion, one official door, and the ceremony shrinks to a search and a click. What never changes across the accents: the checks (next concepts), the gate, and the household's own three acts of copy, register, draw.",
          where: "Every install on every household — laptop, phone, tablet; the general form is the same, the furniture differs.",
          connects: "Chapter 2's birth story, completed from the user's side; Chapter 4's two arrival customs, now walked as craft; Chapter 3's admin question sits at the ceremony's centre; and Lesson 3's proper removal works because it is the undo of exactly these three acts.",
        },
        {
          term: "The doors — right and wrong",
          what: "Bundles arrive through doors, and the doors are not equal. The right doors: the household's own store (the strongest door — the goods checked before shelving, Chapter 2's trusted road) and the maker's own site, reached by typing its address, not by clicking an advert's promise. The wrong doors: the strange site's 'free download', the flashing FIX-NOW, the 'your plugin is out of date' — every door that arrived shouting, rather than being chosen.",
          why: "Where a bundle comes from is the strongest predictor of whether it is safe, working, and honest — Chapter 2's rule, now at the ceremony's head. The wrong doors are not random: they are engineered to be clicked, they copy the right doors' faces (a store's look, a maker's logo, an update's banner), and their goods are the trick category — scareware, bundled extras, and the outright hostile. The family's whole safety rests on one habit at one moment: which door.",
          how: "Practise the door discipline as three tells. Tell one — provenance: was this door chosen by us or pushed at us? The store opened from the household's own face, and the maker's address typed by hand, are chosen; the banner, the pop-up, the message that arrived unasked are pushed. Tell two — the ask: does this door want the owner's password before showing its goods? The right doors ask at the gate for the seating, after the checks; the wrong doors ask first and explain never. Tell three — the offer: 'the paid thing, free' is not a bargain but a costume — Chapter 2's oldest trick, named again because install day is where it waits. And the two honest searches: searching for a maker's name lands on adverts that imitate the maker — read the address in the results before the click, or better, type it; and the family that keeps its receipts (next-but-one concept) never needs to search blind at all.",
          where: "Every install, every 'free download' temptation, every urgent popup — the door question is asked a hundred times a year.",
          connects: "Chapter 2's trusted roads, walked as procedure; Chapter 3's scareware worked example, met at the ceremony's head; the receipts concept keeps the right doors remembered; and the wrong doors are where the course's coming safety module begins its own study.",
        },
        {
          term: "The four checks, before any click",
          what: "Before any install, four checks, in cost order: the source (a right door — proven, chosen, official); the licence (the words read and understood — free, open, trial, subscription, paid — Chapter 2's labels with their consequences); the household (does this bundle's version match our machine's household? — Chapter 4's compatibility); and the room (the keeper's free space, checked in the settings, not guessed).",
          why: "The checks convert installing from collecting into hiring — Chapter 2's discipline, completed. Each check blocks a classic error: the source check blocks the trick category entire; the licence check blocks the trial that quietly becomes a subscription and the 'free' that is nothing of the kind; the household check blocks the disappointing download that cannot run; and the room check blocks the crowded keeper — the machine's slow age, met before it happens instead of after.",
          how: "Run the checks on a real want, in order, and notice their cost: all four are free and take minutes. The source: name the door and how you reached it — if the sentence cannot be said plainly, stop. The licence: find the price line and the words before the download, and say what happens after a year of no payment (Chapter 2's buyer's questions — the answers are printed). The household: read the app's page for the households it serves, against your machine's name and version from the support card (Chapter 3's habit); on the phones, the store does this check silently, which is worth knowing the check exists anyway — the silent check still fails the other way when a maker simply has not built for your household. The room, with arithmetic done: the settings' storage screen says the keeper's free space — a machine with 46 GB free seating a 2 GB guest leaves 44 GB — and the desk's headroom is worth a glance too if the guest is a heavy one (a video editor wants working room, not just shelf room). Four yeses, then the ceremony; any no, and the want waits — a want that cannot pass four free checks was never a need.",
          where: "Every install decision, from a phone game to an office suite; the family's app policy (the challenging exercise) is these four checks written down.",
          connects: "Chapter 2's three honest questions, grown to four with the room check added; the keeper's arithmetic is Module 2 Chapter 4's kinds and sizes, used; and the checks are the same on either household of Chapter 4 — the craft's travelling half.",
        },
        {
          term: "After the click — the first run and the receipt",
          what: "The ceremony ends and the guest's first run begins, and it brings the permission asks: the household, on the guest's behalf, asking politely — may this guest use the camera? the microphone? your files? your location? Each ask is granted or refused, once, and the receipt — where it came from, which licence, what date — is the one line the family keeps.",
          why: "The permission asks are the front desk at its most honest and its most testable: a guest asking for what its job needs is normal (a video-call app may honestly need camera and microphone), and a guest asking for what its job cannot justify is the wrong-door trick wearing a polite form — the lamp asking for the family's address book (Chapter 1's classic, returned). The receipt closes the loop: the family that knows what it seated, under what terms, from where, can uninstall deliberately, audit subscriptions yearly, and never wonder 'where did this come from?'",
          how: "The asks, read with one question: what does this guest's job actually need? Grant the job's needs (the video-call app's camera and microphone, asked at the first call — honest asks); refuse the unjustifiable (the lamp's address book, the game's location, the editor that wants the microphone it will never use) — and know that refusals are revisable politely later in the settings (the asks are rules in the rulebook, changeable when the job truly changes). The receipt, kept as one line in the household's notebook (or the family's): the app's name, the door it came from, the licence word, the date, the terms that matter (the trial's end; the subscription's monthly cost). Three lines of discipline close the lesson: run the four checks before, read the asks during, keep the receipt after — and installing is never again a stranger's business done in the dark.",
          where: "Every first run on every machine; the phone's permission asks are the most-met form; the yearly subscription audit (Lesson 2) reads the receipts back.",
          connects: "Chapter 3's rulebook (the asks are rules, revisable there); Chapter 2's licence words, kept as the receipt's heart; and the receipt is what the quarterly hour (Lesson 3) and the yearly audit (Lesson 2) are run against — the craft's records making the craft easy.",
        },
      ],
      figure: {
        file: "lit1_m3_ch5_fig2_ceremony.png",
        caption: "Figure 3.9 — The install ceremony: the wrong door crossed out, the right doors and the checks before them, and the household's own work — copy, register, draw, and the gate's pause.",
        reading: [
          "Reading the picture top to bottom: at the top, the doors — the wrong door (a strange site's 'free download', an urgent FIX-NOW) crossed out in red, beside the two right doors (the household's own store; the maker's own site, typed by name) and the four checks between them (source, licence, household, room). Below, the household's own work behind every ceremony: copy the bundle to the keeper's shelves, register the guest in the catalogue, draw the icon — and the fourth box, orange, is the gate's pause: the admin question, read before typing.",
          "Trace the division of labour with a finger: your part lives at the top (the door, the checks); the household's part lives below (copy, register, draw). You fetch and check; the household seats. Nothing in the picture happens up the back stairs — and every wrong door is a back staircase drawn to look like a lobby.",
          "Use the picture as a pre-flight card: before the family's next real install, walk it top to bottom aloud — which door? what checks? what will the household do? what will the first run ask? — and keep the receipt's one line at the end. The walkthrough IS the craft; the picture is the walkthrough.",
        ],
      },
      exercise: {
        title: "Exercise — The ceremony, narrated and owned",
        task: "Narrate the install ceremony from memory, in general form, naming who does each part — then twice more in the two accents (the Windows way; the store way), naming what shrinks and what never changes. Finish with the four checks in order, with the room check's arithmetic done: a keeper with 46 GB free seating a 2 GB guest leaves how much, and where is the free space read before you believe any number?",
        hint: "You fetch from a right door; the household copies, registers, and draws; the gate asks the owner's blessing. The accents: the installer way against the store way — the checks, the gate, and the three acts never change. The arithmetic is subtraction; the screen is the settings' storage page.",
        solution: [
          "The general form: the family fetches the bundle from a right door (the store, or the maker's site typed by name); the ceremony is begun; the gate asks its question (the owner's pause, honoured — read before typing); and the household seats the guest — copies the bundle to the keeper's program shelves, registers the guest in the catalogue, and draws the icon. You choose and fetch; the household seats.",
          "The two accents: the Windows way — an installer file fetched from the maker's site and run, the installer performing the seating with the household's blessing (the family's hands fuller; the checks done by the family at the page and the gate); the store way — the household's own store fetches and seats in one motion (the ceremony shrinks to search-and-click; the store has already done the source check by being the official door, and the household check silently). What never changes: the licence is still read, the room is still checked, the gate still asks, and the household still copies, registers, draws.",
          "The four checks and the arithmetic: source (a right door, chosen not pushed); licence (the words read — the buyer's two questions answered before the download); household (the bundle's households against the machine's name and version); room (46 GB free minus a 2 GB guest leaves 44 GB — read from the settings' storage screen, never guessed). Four yeses, then the ceremony; the craft travels whole between households.",
        ],
      },
    },
  ],
};
