// Course 1 (lit1) — Module 3 Chapter 2 content, part B: Lesson 2 (the
// guests: application families, a program's birth, licence words) +
// terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — The guests: application software and its families",
      paras: [
        "The household runs the house; the guests give the house its purpose — the jobs you actually bought the machine for. This lesson sorts the guests into their four great families, follows one program's birth from a programmer's keyboard to your machine's keeper, and teaches the licence words — free, open, trial, subscription, paid — that set what you own when you 'own' software.",
      ],
      concepts: [
        {
          term: "The four families of applications",
          what: "Applications sort into four great families by the job they do. Productivity: writing, counting, presenting — the office family. Communication: messaging, mail, calls — the talking family. Creativity: photo editing, music making, video cutting, drawing — the making family. Entertainment: games, film players, the browser at its leisure — the playing family.",
          why: "Ten thousand apps sound unlearnable; four families are not. The family lens lets a beginner meet any unknown program and place it in a second — which predicts its menus, its file kinds, and its etiquette — and it turns 'what should I install?' from a flood into a question about four shelves.",
          how: "Walk the shelves with examples you likely own. Productivity: the word processor (documents), the spreadsheet (grids and sums), the presentation tool (slides) — the family that earns its name: work made faster. Communication: the mail app, the messaging apps, the video-call apps — the family that moves words between people; note the browser sits in this family too when it works (it carries mail, messages, and pages), which is why the browser is the most-used guest on most machines. Creativity: the photo editor, the music maker, the video cutter, the drawing tool — the family that makes new things from data. Entertainment: games, film and music players — the family of leisure, and the family whose demands on the machine are often the heaviest (games push the worker, the desk, and the screen harder than any other guest — Module 2's parts, at play). The sorting drill: any program, one question — what job is this for? — and the family names itself.",
          where: "Every app store's front page is the four families arranged as shelves; every machine's installed list is a personal library sorted by the same four.",
          connects: "The families complete the two-halves census of Chapter 1: the software half of that worksheet now divides into household and guests, and the guests into four shelves. The lens also organizes this module's last chapter: installing decisions (Chapter 5) are family-by-family decisions — the office suite arrives with a purpose, the game with a warning about its appetite.",
        },
        {
          term: "How a program is born — from code to keeper",
          what: "Every program is born the same way: a programmer (or a team) writes code — the instructions in human-readable form; a translator program (two common kinds: compiler and interpreter — the difference is timing, not magic) converts the code into the machine's switch-numbers; the finished numbers are bundled into a distributable package (a file: the app store's offering, the downloaded installer); and the package is installed — copied onto your machine's keeper and registered with the household.",
          why: "Beginners see apps appear from stores as if by magic, and the magic hides the most useful truth of the software economy: programs are made by people, in advance, in a language closer to yours than to the machine's — and what you install is a bundle of translated numbers, not a live thing. The birth story also explains updates (a new translation replaces the old bundle — Chapter 1's property, in the wild) and compatibility (a bundle translated for one household will not run in another — the next concept's payoff).",
          how: "Walk the four steps with a small, honest example. Writing: a programmer types instructions — 'when the button is pressed, save the file' — in a programming language, saved as text files called source code. Translating: a translator program reads the source and produces the machine-numbers version (a compiler translates the whole bundle in advance, before distribution; an interpreter translates as the program runs, on your machine — the choice is the programmer's, and the user mostly never notices). Bundling: the translated numbers, plus pictures, sounds, and the app's settings files, are packed into one distributable file — the installer or the store package. Installing: the household copies the bundle to the keeper, records it in the catalogue, and draws the icon — the guest is seated, ready for Chapter 1's journey at the first click. The one-sentence version to keep: code is written by people, translated to numbers by programs, bundled for travel, and installed into the household's guest list.",
          where: "Every program you have ever installed — from the biggest office suite to a one-line calculator — and every update that ever replaced one: the birth story is universal.",
          connects: "The birth story extends Chapter 1's definition: software is instructions saved as numbers — and this is how the numbers get written and travel. It previews Chapter 5 (installing is the birth story's last step, done properly and safely) and the course's later programming module, which takes the learner to the programmer's side of the keyboard.",
        },
        {
          term: "Licence words — what you own when you own software",
          what: "Software is sold under licences — the rules that come with the numbers — and the licence words on an app's page tell you the terms before you click. Free: no payment, full program. Open source: no payment, and the source code is public — anyone may read and improve it. Trial: no payment for a while, then the program stops or narrows until you pay. Subscription: payment every month or year; the program works only while the payments do. Paid (a one-time purchase): one payment, the current version is yours to keep.",
          why: "Chapter 1 taught that copying software is a property, not a permission; the licence words are where the permission is written down. A beginner who reads them saves money (trials expiring into charges, subscriptions for apps used twice), avoids trouble (copying what was not offered freely), and — increasingly — runs a household's whole software budget, which for most families is now a real monthly cost.",
          how: "Read the words with their honest consequences. Free and open source together form the no-payment shelf: the difference is visibility, not price — open source means the recipe itself is published (anyone may read, check, and improve it — a tradition of openness with its own culture and its own champions, Linux among them, which this module's Chapter 4 walks in full). Trial: a tasting portion — Chapter 1's worked example met it on a specification sheet; the honest habit is deciding before it expires: keep, or replace with a free alternative. Subscription: the rent model — the numbers work while you pay, and stop (usually gently: files stay readable, editing stops) when you stop; fine for tools used daily, wasteful for tools used twice a year. Paid one-time: the classic purchase — the version you bought keeps working forever, but new versions are new purchases. The budget question every household should ask, once a year: which subscriptions do we still use? — and the safety habit from Chapter 1 rides along: whatever the licence, fetch software from the official source only; a 'free version' of a paid app, offered somewhere strange, is the oldest trick there is.",
          where: "Every app store page, every software purchase, every workplace software budget — and every family's subscription audit.",
          connects: "The licence words complete Chapter 1's copying discussion (the property is the numbers; the permission is the licence) and set up Chapter 5's safe-installing rules: official sources, licence read before download, and subscriptions audited like any other household cost.",
        },
        {
          term: "Compatibility — a guest for the right household",
          what: "Compatibility is the question of whether a program can live in your machine's household: a bundle translated for one operating system will not run under another. Each app store and each program's page names its households: this version for Windows, that version for macOS, this other one for Linux — the same program, translated separately for each.",
          why: "The question sounds technical but is daily: the family buys a new machine with a different OS and discovers half the old guests cannot move; a friend recommends an app that turns out to live in another household; a workplace standardises on one OS and every installer must match. Knowing why — one translation per household — turns each surprise into a checkable fact.",
          how: "The rule and its checks. The rule: the translated numbers speak to the household in the household's own language, and households differ — so programmers (or their studios) translate and bundle separately per OS, and the store for each household carries only that household's bundles. The checks, in the order a careful buyer runs them: which household does my machine run? (find the OS name — Lesson 1's census); does this program offer a version for it? (the app's page names its households); and is this download the right one? (the same program's page often offers several bundles — take the one whose household matches yours). Two honest notes: some programs are translated for all the major households (browsers are the great example — nearly every household hosts them), and the browser itself has softened the borders (much of daily computing now happens in pages rather than programs — work in the browser works anywhere the browser runs, which is why the browser's family placement matters so much).",
          where: "Every software purchase, every machine migration, every 'will this work on my computer?' question anyone will ever ask you.",
          connects: "Compatibility is the birth story's consequence: translated per household, bundled per household, installed per household. It is also the bridge to Chapter 4 (How Windows and Linux Work): two households, one machine-type — the chapter that shows the same hardware hosting either house, and why the choice of household is the machine's biggest software decision.",
        },
      ],
      exercise: {
        title: "Exercise — Read an app-store page like a buyer",
        task: "Open your machine's app store (or any program's official download page) and choose one app you know. Find and write down: its family (which of the four?), its licence word (free, open, trial, subscription, or paid — or a mix), and its household list (which operating systems it offers versions for). Then the two buyer's questions: what would you actually own if you clicked install, and what would happen after a year of not paying anything?",
        hint: "The three finds are all printed on the page: the job (family), the price line (licence), the platform or requirements line (households). Then the licence consequence table: free and open keep working forever; trial narrows; subscription stops working; paid keeps the version you bought.",
        solution: [
          "A sample reading, for a well-known photo editor: family — creativity (its job is editing pictures). Licence — the page offers a free trial, then a subscription (a mix: the tasting portion leads to the rent model). Households — the requirements line names two major operating systems, plus a note about mobile versions (the same program, translated per household).",
          "Buyer's question one — what would you own? Not the numbers themselves in the own-forever sense: you would own the right to run them while the subscription runs — a licence, not a purchase. (If the page had said paid, one-time, the version you clicked would be yours to keep; if free or open, the right is simply granted.)",
          "Buyer's question two — after a year of not paying? The subscription lapses: the program usually keeps your files readable (your data — Chapter 1's irreplaceable half — is not hostage) but stops its work: no editing until payment resumes. The honest habit the answer teaches: put subscription renewals in the household budget's calendar, and audit them yearly — the same discipline as any recurring cost.",
        ],
      },
    },
  ],

  terminology: [
    ["system software", "the machine's household: the programs that run the house — the operating system, the drivers, and the utilities"],
    ["operating system (OS)", "the manager: the one system program that runs the whole machine from wake to sleep — wake, share, catalogue, guard, deliver"],
    ["driver", "a small system program that translates between the operating system and one piece of hardware — one translator per part; installed with the part it serves"],
    ["utility", "a quiet helper program that maintains the machine: backup, clean-up, checking, security"],
    ["backup utility", "the helper that copies your data to another keeper on a schedule — the 3-2-1 rule, staffed"],
    ["security utility", "the household's guard: watches programs for hostile behaviour and files from unknown sources"],
    ["application software", "the guests: programs with jobs of your choosing, installed and removed by you"],
    ["the four application families", "productivity (write, count, present), communication (message, mail, call), creativity (edit, compose, cut), entertainment (play, watch)"],
    ["code / source code", "the human-readable instructions a programmer writes — the recipe before it is translated to the machine's numbers"],
    ["compile / interpret", "the two ways code becomes machine numbers: compiled in advance before distribution, or interpreted as the program runs"],
    ["install", "to copy a program's bundle from its distributor to your keeper and register it with the household — the birth story's last step"],
    ["licence", "the rules that come with the numbers: what you may do with the program, and for how long"],
    ["free / open source", "no payment; open source adds a published recipe — anyone may read and improve it"],
    ["trial / subscription / paid", "trial: free for a while, then narrows; subscription: works while you pay, monthly or yearly; paid: one payment, that version keeps working"],
    ["compatibility", "whether a program can live in your household: bundles are translated per operating system, and each store carries only its own household's versions"],
  ],
};
