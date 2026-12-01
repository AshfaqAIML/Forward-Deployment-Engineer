// Course 1 (lit1) — Chapter 4 content, part B: Lesson 2 (output and
// storage, the units ladder) — continues into file with terminology.

module.exports = {

  lessons: [
    {
      no: 2,
      title: "Lesson 2 — Output and storage: the back of the house, and its arithmetic",
      paras: [
        "Work done in the kitchen is invisible until a plate leaves it, and worthless tomorrow unless the recipes survive the night. This lesson takes the last two stages — output and storage — and then teaches the storeroom's arithmetic: the units ladder from byte to gigabyte.",
      ],
      concepts: [
        {
          term: "Output in full detail",
          what: "Output is every piece of information that crosses from the machine back to the world: light from a screen, sound from speakers, ink on paper, vibration in your hand.",
          why: "Output is the machine answering you. Without it, all the speed and memory in the world produce silence — a kitchen cooking meals nobody ever receives.",
          how: "Each output device translates numbers back into the world. The screen: a grid of pixels, each pixel told its colour number many times per second — Chapter 3's frame-building, seen from the delivery end. The speakers: numbers become air pressure, thousands of adjustments per second. The printer: numbers become dots of ink on paper. The vibration motor: one number — on — becomes a shake. In every case the translation ends in something a human sense can meet.",
          where: "The letter appearing as you type. The voice on a call. The boarding pass from a kiosk. The beep of the microwave — output from an embedded computer, exactly as Chapter 1 promised.",
          connects: "Output closes the visible loop of input-processing-output. But the loop is not the whole story: information that matters must survive, and surviving is the fourth stage's entire job — next.",
        },
        {
          term: "The output devices you will actually meet",
          what: "Daily-life output devices are also few: screen, speakers or headphones, printer, and the small outputs engineers care about — lights, vibrations, motors.",
          why: "The same shelf-sorting skill as with input: a screen is an output device even when it feels like the computer itself, and a printer is an output device even though it sits far from the box. Sorting by stage, not by furniture, is the habit.",
          how: "Run the restaurant test again: each one is a waiter carrying plates outward. The screen carries pictures made of lit dots. The speakers carry pressure waves. The printer carries ink patterns. None of them decides anything; they only deliver what the kitchen finished.",
          where: "A family desk: one screen, one pair of headphones, one printer rarely used and always needed. A phone: screen, speaker, vibration motor — three outputs in one slab.",
          connects: "Some devices serve both directions: a touchscreen is an input surface and an output surface stacked in one glass. That is not a contradiction — it is two devices sharing a body, and the stage question still has one answer per journey.",
        },
        {
          term: "Storage in full detail",
          what: "Storage is the stage of keeping: information placed on a drive, safe without power, until deliberately deleted. The drive is the storeroom; the files are its labelled shelves.",
          why: "Everything you value about your digital life — photos, messages, documents, the apps themselves — survives only because of this stage. Chapter 2's backup habit is a storage habit; this lesson is its foundation.",
          how: "A drive holds enormous numbers of bytes — Chapter 3's switch patterns — organised into named files and folders, kept in order by the operating system (the manager, still). Two honest properties matter to a user: capacity (how many bytes fit) and speed (how quickly the processor can fetch them). Capacity fills; speed varies; both are measurable, which is the arithmetic coming next.",
          where: "The phone's built-in drive. The laptop's drive. The USB stick in a drawer. The shop's whole storage shelf, from tiny sticks to room-sized arrays — same stage, different sizes.",
          connects: "Storage completes the four stages, and the circle closes: a file taken out of storage becomes input for new processing. Input, processing, output, storage — then storage feeds input again, all day, for years.",
        },
        {
          term: "The units ladder — byte, KB, MB, GB",
          what: "Information is counted in bytes. One byte is eight bits — about one letter. Then a ladder of thousands: one KB is about a thousand bytes; one MB is about a thousand KB; one GB is about a thousand MB.",
          why: "These three letters decide purchases, fill phones, and price data plans. A beginner who can move comfortably along the ladder holds one of the most practically valuable skills in this entire course.",
          how: "Climb it slowly, holding one honest simplification: each step multiplies by one thousand (the full truth has a small twist, which this lesson gives at the end, but the thousand-ladder is the everyday working tool). One byte: one letter. One KB: about half a page of plain text. One MB: about one photo from a modern phone, or about one minute of song. One GB: about a film, or a small library of photos. Two worked examples do the real arithmetic: a 2,500-byte file is 2.5 KB, and a 16 GB phone holding photos of 250 KB each fits 64,000 of them — sixteen thousand thousands, divided by two hundred and fifty.",
          where: "Storage labels (16 GB, 128 GB, 512 GB), file sizes (a 3 MB photo, a 1.5 GB film), data plans (5 GB per month), app sizes (250 MB).",
          connects: "The ladder is Chapter 3's bits and bytes grown to shopping size. And now the twist, kept honestly: technicians sometimes count the ladder in 1,024s — because binary doubling gives 1,024 as the round-feeling thousand of their world — so an old shop label may mean slightly more than its everyday reading. This course uses the thousand-ladder for all its arithmetic, says so whenever it matters, and notes that both readings agree to the accuracy any decision needs.",
        },
      ],
      figure: {
        file: "lit1_ch4_fig2_units.png",
        caption: "Figure 4.2 — The units ladder: byte, KB, MB, GB — each step one thousand times bigger.",
        reading: [
          "Reading the picture from bottom to top: one byte (eight switches, about one letter); one KB (a thousand bytes, about half a page of text); one MB (a thousand KB, about one photo or one minute of song); one GB (a thousand MB, about a film or a photo library).",
          "The small arrows between the boxes are the ladder's whole rule: multiply by one thousand at each step. Nothing else to memorise — KB to MB is a thousand, MB to GB is a thousand, exactly as metres to kilometres are.",
          "The line at the bottom does real work: a 16 GB phone holds about 64,000 photos at 250 KB each — the arithmetic of worked example 2, resting on this ladder. Test yourself: cover the boxes and rebuild the ladder aloud from memory, with one everyday example per rung.",
        ],
      },
      exercise: {
        title: "Exercise — Climb the ladder yourself",
        task: "On paper, convert: (1) 3,000 bytes into KB; (2) 2 MB into KB; (3) 5 GB into MB; (4) a 4 GB USB drive holds photos of 500 KB each — how many photos? Show the step you used for each, and check one of your answers a second way.",
        hint: "Down the ladder (bigger unit to smaller) multiply by 1,000; up the ladder divide. For (4), first find the drive's size in KB, then divide by the photo size in KB.",
        solution: [
          "3,000 bytes = 3,000 divided by 1,000 = 3 KB.",
          "2 MB = 2 x 1,000 = 2,000 KB.",
          "5 GB = 5 x 1,000 = 5,000 MB.",
          "4 GB = 4,000 MB = 4,000,000 KB. Photos: 4,000,000 divided by 500 = 8,000 photos.",
          "Second-way check on (4): 1 GB holds 1,000,000 KB, and 1,000,000 divided by 500 = 2,000 photos per GB; four GB give 4 x 2,000 = 8,000. Both routes agree, so the answer is trusted.",
        ],
      },
    },
  ],

  terminology: [
    ["input device", "a part that carries information from the world into the machine — keyboard, mouse or trackpad, touchscreen, microphone, camera, scanner"],
    ["output device", "a part that carries information from the machine back to the world — screen, speakers, printer, vibration motor"],
    ["RAM (memory)", "the processor's fast temporary working space, cleared when power goes off — the kitchen bench"],
    ["drive (storage)", "the part that keeps files permanently, safe without power, until deliberately deleted — the storeroom"],
    ["USB drive (memory stick)", "a small portable storage device you can carry in a pocket and plug into any computer"],
    ["capacity", "how many bytes a drive can hold — its size in KB, MB, or GB"],
    ["kilobyte (KB)", "about one thousand bytes — roughly half a page of plain text"],
    ["megabyte (MB)", "about one thousand KB — roughly one phone photo, or one minute of song"],
    ["gigabyte (GB)", "about one thousand MB — roughly one film, or a library of photos"],
    ["data plan (data allowance)", "the number of MB or GB a phone company lets you use each month over its network"],
    ["cloud storage", "storage space on someone else's machines, reached through the internet — like renting a storeroom across town"],
    ["save", "the act of walking work from memory (the bench) to storage (the storeroom) so it survives"],
  ],
};
