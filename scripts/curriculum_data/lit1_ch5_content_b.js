// Course 1 (lit1) — Chapter 5 content, part B: Lesson 2 (beyond the
// personal shapes: servers, embedded computers, the cloud) + terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Beyond your pocket: servers, hidden computers, and the cloud",
      paras: [
        "The four personal shapes each serve one person. But most of the computing in the world serves many people at once, or hides inside other machines entirely. This lesson visits both places — and ends with the word that ties your pocket to a building on another continent: the cloud.",
      ],
      concepts: [
        {
          term: "Server — the machine that serves many",
          what: "A server is a computer built to serve many users at once: it holds files, websites, and services, and answers requests arriving from other machines through a network.",
          why: "One machine per person cannot deliver a shared world. A video you watch, a message you send, a page you open — each lives on machines somewhere else, answering millions of requests. Someone must run those machines, and they are built for the job.",
          how: "Run the stage test and find the differences are all in the serving, not in the nature: input arrives as network requests instead of key presses; processing is the same instruction cycle; output travels back along the network instead of to a screen beside it; storage is enormous — Chapter 4's storeroom scaled to whole buildings. Two design choices follow from serving many: no screen of its own is needed (its users are elsewhere), and reliability is everything — a machine thousands depend on is built to run for years without stopping, in cool rooms with backup power.",
          where: "The machines behind every website, every message app, every video service, every bank's records, every school's shared files.",
          connects: "A server is not a different kind of computer — it is the same four stages pointed outward at many users instead of inward at one. Chapter 1's model did not need one change to cover it; that is what it means to be a good model.",
        },
        {
          term: "Embedded computers — hidden in plain sight",
          what: "An embedded computer is a small computer hidden inside another machine, doing one fixed job: running the washing machine's program, timing the microwave, managing a car's engine.",
          why: "Chapter 1 met these briefly; this lesson completes the picture, because embedded computers outnumber all the other shapes together by a wide margin. They are why the module's title says computers, plural, shapes — most computers wear no computer shape at all.",
          how: "The stage test on a washing machine, in full: input — the dial position, the buttons, the door switch; processing — the hidden processor follows its one program through fill, heat, tumble, drain, spin; output — the drum, the pump, the beeps, the display; storage — the program itself and the memory of your chosen settings. The design difference from a phone: the program is fixed by the maker. You choose among its cycles; you cannot install new ones. One trick, taught forever — Chapter 2's partnership, frozen at the factory.",
          where: "Washing machines, microwaves, lifts, ATMs, card readers, traffic lights, cars (many each), medical pumps, toys that talk.",
          connects: "Embedded computers close the loop the module opened: Chapter 1 asked you to see the till as a computer; you can now narrate one in full stage-and-clerk detail. The hidden machines are the least glamorous and the most numerous — the quiet majority of the computer world.",
        },
        {
          term: "The cloud — other people's servers",
          what: "The cloud is a friendly word for a simple fact: storage and services on other people's servers, reached through the internet. Your files live on machines in buildings you will never visit, and come back to you whenever you ask.",
          why: "The word confuses beginners into imagining something airy and mystical. Nothing airy is happening: it is Chapter 4's storeroom, rented, on the far side of a road. Demystifying it makes every cloud decision — backup, photos, subscriptions — an ordinary storeroom decision you already know how to make.",
          how: "Follow one photo upward: you tap upload (input); your phone sends it along the network (the road from Chapter 4); a server receives it, processes it into its storage, and later — from wherever you are, on whichever of your machines — sends it back on request (output on your screen). The four stages run on both ends with a road between them. What the arrangement honestly buys: your files survive your phone's death (Chapter 2's backup reason), and follow you to any machine. What it honestly costs: the road must be travelled (no network, no files), and the storeroom's keeper is a company — so the choice of keeper is a trust decision, which is a human one.",
          where: "Cloud photo backups. Email that follows you between devices. Documents several people edit from several cities. Streaming — films kept on servers, watched without ever being stored on your machine.",
          connects: "The cloud joins this chapter's two halves: it is servers (Lesson 2) doing storage (Chapter 4) for a person with a phone (Lesson 1) over a network (Chapter 4's road). Every module idea in one service — which is why it closes the lesson.",
        },
        {
          term: "Supercomputers — science at national scale",
          what: "A supercomputer is many processors working together as one machine, built for problems too enormous for any single computer: weather forecasting, climate models, drug research, physics simulations.",
          why: "Some questions — tomorrow's weather over a whole country, the folding of a protein — need more arithmetic than any desk machine can attempt in useful time. The scale is hard to picture, and the honest way to picture it is by its job: it is the same clerk, multiplied into a stadium of clerks all working at once.",
          how: "The stage test holds even here — input (the measurements and the model), processing (billions of billions of arithmetic steps, split across the processors), output (a forecast, a simulated molecule), storage (vast arrays holding the data and results). What changes is scale and price and purpose; what does not change is anything you have learned. This course will not train you to run one; it trains you to read about one without mystery.",
          where: "National laboratories and weather services. Research universities. Any headline about climate models or vaccine research.",
          connects: "The supercomputer is the far end of the size spectrum in Figure 5.2 — the proof that the module's vocabulary scales from a pocket to a national laboratory without needing a single new word.",
        },
      ],
      figure: {
        file: "lit1_ch5_fig2_spectrum.png",
        caption: "Figure 5.2 — The size spectrum: from embedded chip to supercomputer.",
        reading: [
          "Reading the picture left to right along the ladder: EMBEDDED (hidden inside one machine), PHONE (pocket computer), DESKTOP (desk computer), SERVER (serves many users at once), SUPERCOMPUTER (science at national scale). The dots mark the stops; the arrow runs from your pocket outward.",
          "Read the two sentences under the ladder as the figure's message: every stop runs the same four stages and the same literal clerk — what changes is size, speed, and who it serves. And a phone is not a small desktop; it is a full computer shaped for a pocket.",
          "Use the figure as a map for the rest of your reading life: every technology story you meet — a new phone, a data centre, a car's chips, a weather model — has a place on this line. Finding the place is the first step of understanding the story.",
        ],
      },
      exercise: {
        title: "Exercise — Place ten machines on the spectrum",
        task: "Place each of these on the spectrum (embedded, phone, tablet, laptop, desktop, server, supercomputer) and say in half a sentence what it serves: (1) a lift controller; (2) the machine answering a website's visitors; (3) a nurse's pocket computer for messages; (4) the family machine in the corner at home; (5) a car's engine manager; (6) a national weather service's forecaster; (7) a student's all-day bag machine; (8) the kitchen recipe-holder; (9) the machine storing your cloud photos; (10) the card reader at a shop.",
        hint: "Ask two things per item: does it serve one person or many, and is it visible as a computer or hidden inside something?",
        solution: [
          "1 lift controller — embedded (hidden, one fixed job). 2 website machine — server (many users at once). 3 nurse's pocket computer — phone (one person, always carried). 4 family corner machine — desktop (stays put, separate parts). 5 engine manager — embedded (hidden inside the car). 6 weather forecaster — supercomputer (national-scale science).",
          "7 student's bag machine — laptop (travels daily, keyboard work). 8 kitchen recipe-holder — tablet (light slab, touch). 9 cloud photo store — server (other people's machines, reached through the internet). 10 card reader — embedded (hidden inside the till's world, one job).",
          "Check yourself: the two sorting questions — one or many, visible or hidden — answer every item. If you hesitated on 9, note the lesson's demystification: the cloud is servers, nothing airier. Score eight or better and the spectrum is yours.",
        ],
      },
    },
  ],

  terminology: [
    ["desktop", "a computer in separate parts that stays in one place — case, screen, keyboard, mouse — with the biggest parts and easiest repairs"],
    ["laptop", "a whole computer folded into one slab — screen, keyboard, trackpad, battery — carried in a bag"],
    ["tablet", "a single glass slab computer worked by touch, with an optional add-on keyboard — light, handheld"],
    ["smartphone", "a full computer shaped for a pocket: touchscreen, camera, its own processor, memory and drive, and a network connection"],
    ["server", "a computer built to serve many users at once, holding files and services and answering network requests"],
    ["data centre", "a building of servers — cool rooms, backup power, thousands of machines serving millions of users"],
    ["embedded computer", "a small computer hidden inside another machine, doing one fixed job set by its maker"],
    ["the cloud", "storage and services on other people's servers, reached through the internet — a rented storeroom across town"],
    ["supercomputer", "many processors working as one machine, built for problems too enormous for any single computer — weather, climate, drug research"],
    ["portability", "how easily a machine travels — the trade-off that most divides the four personal shapes"],
    ["repairability", "how easily a machine can be opened and mended part by part — highest in desktops, lowest in phones"],
    ["wearable", "a small computer worn on the body — a watch or fitness band — the phone's smallest sibling"],
  ],
};
