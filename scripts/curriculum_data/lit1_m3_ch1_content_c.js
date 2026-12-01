// Course 1 (lit1) — Module 3 Chapter 1 content, part C: Lesson 3
// (software's honest character) + worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The honest character: copied, updated, broken",
      paras: [
        "The journey is walked; the chapter closes with the properties that make software feel so different from everything else you own. Software can be copied perfectly, changed after purchase, and broken without anything breaking — three properties, one cause: it is numbers, not parts. Understanding them is understanding what you actually own when you own software.",
      ],
      concepts: [
        {
          term: "Copied perfectly — the zero-cost twin",
          what: "Software can be copied exactly, endlessly, at almost no cost: the instructions are numbers, and numbers copy without loss. A copied program is not a photograph of the original — it is the original, again. Every copy is a perfect twin.",
          why: "This property separates software from every physical good you have ever owned, and it explains the modern world's software economics: why one programmer's work can serve a million machines, why downloads replaced boxes, and why the shop's software shelf shrank to a webpage. It also explains the honest legal line: perfect copying is a property, not a permission — most software is sold with rules about copying, and the rules are part of the purchase.",
          how: "Contrast the two halves at the moment of duplication. Copy a file: instant, exact, free — the twin runs as well as the original, forever. Copy a keyboard: impossible in any home sense — hardware is one object, and a second one must be built, shipped, and sold. This is also the property behind the course's most practical habit: a copied program file can be kept as a spare (a backup of instructions), and Module 2's 3-2-1 rule protects data first precisely because data — your unique letters, photos, records — is the half that cannot be re-downloaded when lost. The instructions half can, usually, be fetched again; the data half cannot.",
          where: "Every app store (the same file, downloaded a million times), every operating system update (a new copy replacing an old), every backup of anything digital — all of it rides on this one property.",
          connects: "This is the numbers-nature of Module 1 Chapter 3 showing its economic face: because software is switch-numbers, it inherits everything numbers can do — and copying exactly is the first of them. The next two properties (updated, broken) are the same nature wearing different clothes.",
        },
        {
          term: "Updated — the product that changes after you buy it",
          what: "Software can be changed after purchase: new instructions written, old ones replaced, the whole program made better — or simply different — while the hardware sits untouched. An update is a new copy of some or all of a program's instructions, installed over the old.",
          why: "Beginners are often surprised that their machine's behaviour changes overnight: apps gain features, menus move, the system itself shifts under them. Knowing why — the instructions half is replaceable, and its makers routinely replace it — turns surprise into expectation, and expectation into patience. It also carries the module's safety thread forward: updates are the maker's way of mending weaknesses, and the habit of accepting them (from the official source only) is one of the course's safety reflexes.",
          how: "Picture the keeper's shelves at update time. The old app's file is retired; a new file, with the new instructions, takes its place; your data — the documents, the settings — is carefully carried across and left standing. That three-step shape (retire the old instructions, place the new, preserve the data) is every update on every machine, and it is why the instructions/data distinction from Lesson 1 is not academic: the update's designers depend on it, and the rare bad update is almost always one that fumbled the data-carrying step. Two honest notes: some updates add features (visible changes), and some mend invisible weaknesses (nothing you see, everything you need — both are updates, and the invisible kind is often the more important); and the word upgrade means a bigger change, usually bought, while updates are usually free — the course uses the words that way.",
          where: "Every machine that connects to the internet: apps and systems updating weekly, silently or with a notice; the washing machine's controller, updated at the factory, never at home — the spectrum is wide, and the principle is one.",
          connects: "Updates are the practical heart of this module's Chapter 5 (installing, updating, removing applications), where the habit is taught in full. Here the idea is planted: change is software's nature, the data-preserving shape is what makes it safe, and the official source is the safety condition.",
        },
        {
          term: "Broken — bugs, crashes, and the cure",
          what: "Software can be broken without anything breaking: a wrong instruction, a missing case, a program asked to do something its list never covered. A bug is a mistake in the instructions; a crash is a program stopping — the manager clearing it from the desk because it stopped responding. No part is damaged; the machine itself is fine.",
          why: "This is the property that frightens beginners most and needs frightening least. A crashed app feels like the machine's death; the truth is closer to a guest leaving a dinner party — abrupt, impolite, and completely recoverable. Knowing that bugs live in instructions (fixable by an update) and crashes leave hardware untouched turns panic into procedure: reopen the app; if it crashes again, restart the machine (the manager's own cure — clear the desk, start the queues fresh); if a bug persists, it is the maker's to mend, and an update usually arrives carrying the mend.",
          how: "Learn the three honest words and their exact meanings. Bug: a mistake in a program's instructions — the recipe with a wrong step; it makes the app misbehave the same way every time until the maker fixes the list. Crash: a running program stopping — the guest leaving; the manager clears the desk space, the app's file stays safe on the keeper, and reopening almost always works. Freeze: a program that stops responding but has not left — the guest sitting silent; wait a moment, then close it if it stays frozen. The procedure in cost order (the course's discipline): wait, reopen, restart, update, report — five steps, cheapest first, and the first two cure nearly everything.",
          where: "Every machine, every week: the app that quits without a notice, the browser tab that freezes, the game that stutters — instructions misbehaving, hardware unharmed, procedure available.",
          connects: "The wait-reopen-restart-update-report ladder is Module 2's cost-order diagnosis discipline, carried into the software half — and the crash explanation is where this chapter quietly completes a circle: the machine can recover from a bad guest precisely because the manager (system software) holds the household and can clear any desk. Chapter 3 makes that sentence its subject.",
        },
      ],
      exercise: {
        title: "Exercise — The character inventory",
        task: "Take one app you use weekly. Answer in writing, three short paragraphs: (1) What would you lose if it were removed from your machine tomorrow — and what would you still have? (Use the instructions/data distinction.) (2) Has it changed since you first used it — and what does that tell you about which half of the machine changed? (3) What is your five-step procedure, in cost order, the next time it crashes?",
        hint: "For (1): the app's instructions can be re-fetched — what cannot? For (2): new features and moved menus are new instructions on the same hardware. For (3): wait, reopen, restart, update, report — cheapest first.",
        solution: [
          "A sample answer, for a music app: (1) If it were removed, the instructions go — but my songs, playlists, and settings are data, and data is what I would truly lose (unless backed up, per the 3-2-1 habit). The app itself could be re-downloaded in minutes: instructions are replaceable; my library is not. The inventory: replaceable — the app; irreplaceable — the data.",
          "(2) It changed last month: a redesigned interface and a new queue feature, on the same phone, with no hardware touched. That is the updated property in daily life — the invisible half was replaced while the touchable half sat still — and the change arrived as an update, from the official store, which is the safety condition the chapter named.",
          "(3) The procedure: wait (a frozen moment often passes); reopen (the crash cleared the desk space; the file is safe on the keeper); restart (the manager's cure — fresh desk, fresh queues); update (persistent bugs are the maker's to mend, and the mend arrives as an update); report (the maker cannot fix what it never hears about). Cheapest first, panic never.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Sorting a mixed basket",
      setup: "A friend empties a shopping bag onto your desk: a wireless mouse, a game on a disc, a pair of headphones, a memory card full of holiday photos, and a laptop. Sort every item into hardware or software by the touch test — and where an object and its contents sort differently, say both answers. Then answer: which items are instructions, which are data, and which are neither?",
      steps: [
        "The touch test, item by item. The wireless mouse: touch it — hardware (an input device, Module 2 Chapter 5's family). The game on a disc: the disc itself is hardware (a keeper's disc form — touch it), and the game on it is software — say both. The headphones: hardware (an output device). The memory card: hardware (the keeper's smallest form, Module 2 Chapter 4), and the photos on it are software — data — say both. The laptop: hardware — a whole machine of hardware, carrying software inside it.",
        "The basket's honest score: five objects, five hardware answers (mouse, disc, headphones, card, laptop) — and two software answers hiding inside objects (the game on the disc, the photos on the card). The lesson of the border cases, said twice because it deserves saying twice: the touch test sorts the object; the contents question sorts what rides inside.",
        "Instructions, data, or neither? The game: instructions (a program — the machine obeys it). The photos: data (the machine works on them). The mouse, headphones, card, laptop, and the disc and card as objects: neither — they are hardware, and the instructions/data question is the software half's question. One answer per item, no item with two roles on this question — the sorting stays clean because the questions are asked in order: touch test first, then contents, then role.",
        "The general lesson: sorting is reliable exactly when the questions are asked in the right order — can I touch it? (hardware or software), then does the machine obey it or work on it? (instructions or data). Any item you will ever meet sorts cleanly through those three questions in that order, and the discipline is worth more than the vocabulary it produces.",
      ],
    },
    {
      title: "Worked example 2 — Reading the software line of a specification sheet",
      setup: "A shop's specification sheet for a laptop reads: Operating system included; Applications: browser, photo editor, office suite (trial). Translate this line into plain English for a beginner, and evaluate it honestly: what is bought, what is borrowed, and what should the buyer plan for?",
      steps: [
        "Translate, phrase by phrase. Operating system included: the manager — system software — is pre-installed on the keeper, and the machine wakes into it on day one (this is normal: no consumer machine sells without one, and its absence would make the hardware unusable). Applications: browser, photo editor, office suite (trial): three guests, pre-installed — but the third word is the load-bearing one.",
        "The trial is a time-limited copy: instructions that stop obeying when the trial ends — the classic example of software-as-permission. The physical pattern is impossible (a keyboard that stops typing in thirty days would be a scandal); the software pattern is ordinary business. The buyer should read the trial honestly: it is a tasting portion, not a purchase.",
        "Evaluate for the buyer: what is bought — the hardware (the whole touchable machine) and a licence to run the pre-installed system software and apps, under the maker's rules. What is borrowed — the trial, and any subscription-limited app. What to plan for: the apps the buyer actually needs may need installing (this module's Chapter 5), and the trial's end should be met with a decision, not a surprise — keep paying, or replace with a free alternative, before it expires and the documents it opens become awkward to reach.",
        "The general lesson: a specification sheet's software line is a list of instructions that ride with the machine — some owned outright, some licensed, some merely tasted. The touch test told you which half of the purchase this line describes; the words included, trial, and subscription tell you the terms. Reading both is the difference between buying a machine and being surprised by one.",
      ],
    },
    {
      title: "Worked example 3 — The journey narrated, part by part",
      setup: "Using the five stations of Figure 3.2 (click, manager, keeper, desk, worker — with the screen as the destination), narrate the opening of a photo editor, and then answer the three follow-up questions: where is the app when it is closed, why does the first open feel slower than a second immediate open, and what exactly is the machine doing when it feels slow with six apps running?",
      steps: [
        "The narration, station by station. Click: the pointer lands on the icon — a picture of the app's file, asleep on the keeper — and the click travels through the input machinery to the manager. Manager: already running (it always is — it woke with the machine), it receives the click, checks its catalogue, and finds the photo editor's file on the keeper's shelves. Desk: the manager copies the instructions from keeper to desk — RAM — and the copy is the whole difference between asleep and running. Worker: the instruction cycle begins on the app's list — fetch, decode, execute, millions per second — and the app's first results are computed. Screen: the opening window is drawn, and the app is alive: running means exactly this, and nothing more mystical.",
        "Follow-up one — where is the app when closed? On the keeper, asleep in its file, intact. Closing cleared the desk space and stopped the worker on that list; it did not touch the file. The next click repeats the journey from the beginning.",
        "Follow-up two — why is the first open slower than an immediate second open? Two honest reasons, both Module 2 knowledge: the copy itself (keeper to desk is a real road, and first opens copy more — the app's full instructions and its working materials), and the crowd (a second immediate open often finds some materials still on the desk or close at hand in the manager's care). The journey is the same; its road conditions differ.",
        "Follow-up three — what is the machine doing when slow with six apps? The desk is crowded: six programs' instructions and materials fill it, and the manager juggles — swapping materials between desk and keeper, the slow road — so each program gets its slices. The worker is not tired; the desk is full. Closing two guests is the free remedy, and the machine recovers instantly: the crowd, not the machinery, was the slow.",
        "The general lesson: every question in this example answered itself once the five stations were named — which is the argument for learning the machine's map before its software. The software half is new; the journey runs entirely on Module 2's roads.",
      ],
    },
  ],
};
