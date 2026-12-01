// Course 1 (lit1) — Chapter 4 content, part C: Lesson 3 (the journey and
// its limits) and worked examples. (File b holds Lesson 2 + terminology.)

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — The four stages as one journey, and its limits",
      paras: [
        "You have now taken each stage alone. This lesson joins them into the flowing journey they always are in real life, and then — because real life is where you live — examines what happens when a stage reaches its limit. Slow and full, the two everyday complaints, both become explainable.",
      ],
      concepts: [
        {
          term: "One journey, start to finish — a photo's story",
          what: "Follow one photo from the world to its safe place: light enters the camera (input); the sensor's numbers are checked, shaped, and prepared (processing); the screen lights its dots and you see the shot (output); the file is kept on the drive (storage) until you share or delete it.",
          why: "Beginners can list the four words but cannot yet see them as one continuous motion. The photo's story builds that motion, and it is the model for every other journey — message, song, document, game save.",
          how: "Walk it with times attached. The tap of the shutter button is input. The sensor's grid of light measurements — a number for every dot — arrives in a fraction of a second (input becoming data). The processor runs the camera app's instructions over those numbers: brightening, sharpening, compressing (processing — the biggest share of the work). The finished numbers go to the screen as a frame of lit pixels (output). And the file is written to the drive under its new name (storage). Figure 4.1 draws exactly this journey.",
          where: "Every photo you have ever taken. Every message: typed (input), prepared and routed (processing), shown on the other person's screen (output), kept in both histories (storage).",
          connects: "The journey shows the stages as a circle, not a line: open the photo tomorrow and storage feeds input again. It also sets up the chapter's final question — where does this journey strain? That is next.",
        },
        {
          term: "When the bench is crowded — the memory limit",
          what: "The memory limit is reached when too many running programs want bench space at once. Each gets a smaller share, and the whole machine serves everything slowly.",
          why: "This is the most common cause of a slow device, and the most commonly misdiagnosed as the processor being old or the storage being full. Naming the right limit is the difference between closing programs (free) and buying a new machine (not free).",
          how: "The bench has a fixed size — say 4 GB or 8 GB on the label. Every running program occupies a stretch of it: the browser with twenty tabs far more than a notes app. When the bench fills, the manager begins juggling, moving idle work aside to make room — and juggling takes time that shows up as waiting. The user-side signs: switching between apps goes slow, typing stutters, the spinning symbol appears. The user-side fix: close what you are not using, then wait a moment for the manager to tidy the bench.",
          where: "The laptop that feels brand new again after a restart — restart clears the bench completely. The phone that slows after a week of never-closed apps.",
          connects: "This is Chapter 3's crowded-desk idea, now with the user's diagnosis and remedy attached. It is also the partnership again: the machine does the juggling; you decide what deserves bench space.",
        },
        {
          term: "When the storeroom is full — the storage limit",
          what: "The storage limit is reached when the drive holds all it can: no new photos, no new apps, no updates, and often general sluggishness as the system hunts for room.",
          why: "Unlike a crowded bench, a full storeroom does not clear on restart — the files are permanent by design. The remedy is different in kind: decide what to keep, and where else to keep it.",
          how: "The arithmetic you now own makes the diagnosis exact. A 128 GB phone with 32 GB of files has 96 GB free — and at 5 MB per song, that is room for 19,200 more songs, but at 3 GB per film, room for only 32 films. When the warnings begin, the choices are the ones Chapter 2 prepared: delete what you do not value (the duplicate photos, the abandoned apps), move precious things to another shelf (a computer, a USB drive, or rented cloud storage — storage somewhere else, reached through the internet), or carry a bigger storeroom (a new device or a memory card, where the machine allows).",
          where: "The phone that refuses to take one more photo at a wedding. The laptop that cannot update because it needs 5 GB free. The full-is-full warning screen.",
          connects: "This is the backup lesson's twin: backup is about safety (a second copy elsewhere); freeing space is about capacity (fewer or elsewhere). Both are storeroom management, and both are judgement work — which files matter is a human question, always.",
        },
        {
          term: "When the journey itself is long — the network limit",
          what: "Some journeys extend beyond your device: a message or a video crosses a network, and the slowest stretch of road sets the speed of the whole trip. Data plans price exactly this road.",
          why: "Beginners blame the machine for slowness that belongs to the road. Knowing that networks are a stage-like limit — measurable in MB and GB — turns monthly mysteries into arithmetic.",
          how: "A data plan is a monthly allowance of bytes crossing the phone company's roads: 5 GB per month, say. Every activity spends from it, roughly: a page of text, a trickle of KB; a photo-heavy hour of browsing, tens of MB; an hour of standard video, around 700 MB; an hour of music streaming, roughly 60 MB. The worked examples turn a 5 GB plan into a real monthly budget — and the everyday fix is one habit: use wireless at home (a different, usually unmetered road) and save the plan's bytes for the street.",
          where: "The plan that dies on day 24 of the month. The video that plays instantly at home and stalls on the bus. The warning message at 80 percent used.",
          connects: "The four stages live on your device; the network is the road between devices — Chapter 1's connection reason made physical. With this, the module's map is complete: machine, reasons, inside, stages — and next chapter, the shapes the machine comes in.",
        },
      ],
      figure: {
        file: "lit1_ch4_fig1_journey.png",
        caption: "Figure 4.1 — One photograph's journey through the four stages, from light to kept file.",
        reading: [
          "Reading the picture left to right: INPUT (light enters the camera; the picture becomes numbers), PROCESSING (the numbers are checked, shaped and prepared), OUTPUT (the screen lights its dots: you see the photo). Below, in orange: STORAGE (the file is kept on the drive until you delete it).",
          "The three arrows into storage carry the chapter's honesty: a photo may be saved at once (the camera app's default) or saved later (your choice in some apps) — but until one of those arrows is travelled, the photo lives only on the bench, and a power cut takes it. Saving is walking work to the storeroom; that is the whole meaning of the word.",
          "Use the picture as a template: pick any action from your day — sending a message, playing a song, saving a document — and retell it along these four boxes. The four-stage model is not exam knowledge; it is a narration skill, and this is the practise.",
        ],
      },
      exercise: {
        title: "Exercise — Diagnose three ordinary evenings",
        task: "Write, for each situation, which stage or limit is straining, and one remedy: (1) fifteen browser tabs and a video call, everything stutters; (2) the phone refuses new photos and warns storage full; (3) at home the film plays instantly, on the bus it stops to buffer every minute. One sentence of diagnosis and one of remedy each.",
        hint: "Match to the lesson's three limits: the bench (memory), the storeroom (storage), the road (network). Name the limit before naming the fix.",
        solution: [
          "Evening 1 — the bench: too many running programs crowd memory. Remedy: close the tabs and apps not needed for the call, or restart to clear the bench entirely.",
          "Evening 2 — the storeroom: the drive is at capacity. Remedy: delete duplicates and abandoned apps, move precious files to a computer, USB drive or cloud storage, or add a memory card if the phone allows.",
          "Evening 3 — the road: the bus connection is slower or more congested than home wireless. Remedy: download the film at home before travelling, or accept a lower-quality stream that spends fewer bytes per minute.",
          "Check yourself: each diagnosis names a limit (bench, storeroom, or road), not just a symptom word like slow. That naming habit is this chapter's most transferable skill.",
        ],
      },
    },
  ],

  workedExamples: [
    {
      title: "Worked example 1 — A file of 2,500 bytes",
      setup: "A short note file is 2,500 bytes. Express its size in KB, and then in MB.",
      steps: [
        "State the ladder rule: 1 KB is about 1,000 bytes; going up the ladder (from the smaller unit to the bigger) means dividing by 1,000.",
        "Convert to KB: 2,500 bytes divided by 1,000 = 2.5 KB. Write the division — never convert in your head when the result will be spoken to others.",
        "Convert to MB: 2.5 KB divided by 1,000 = 0.0025 MB. The number is tiny, which is itself the finding: plain text is cheap. A page of text costs about as much as one two-thousandth of a photo.",
        "Verify the first step a second way: 2.5 KB x 1,000 = 2,500 bytes. The round trip restores the original, so the conversion is trusted.",
        "Say the meaning: this file is small enough that thousands of them fit in a single MB — which is why notes never fill a phone, and photos do.",
      ],
    },
    {
      title: "Worked example 2 — How many photos on a 16 GB phone?",
      setup: "A phone has 16 GB of storage, and each photo from its camera is about 250 KB. Roughly how many photos fit?",
      steps: [
        "Make the units match before dividing — the classic first move of all unit arithmetic. Convert the phone's size to KB: 16 GB = 16 x 1,000 MB = 16,000 MB; 16,000 MB = 16,000 x 1,000 KB = 16,000,000 KB.",
        "Divide: 16,000,000 KB divided by 250 KB per photo = 64,000 photos.",
        "Round into a speakable sentence: about sixty-four thousand photos — call it tens of thousands, if honesty about roughness matters (it usually does: photo sizes vary).",
        "Verify a second way: 1 GB = 1,000,000 KB, and 1,000,000 divided by 250 = 4,000 photos per GB; 16 x 4,000 = 64,000. Both routes agree.",
        "Note the estimate's honesty: photos vary in size, the system itself occupies some of the 16 GB, and videos spend far more. The method, not the exact figure, is the durable skill.",
      ],
    },
    {
      title: "Worked example 3 — Surviving the month on 5 GB",
      setup: "A data plan allows 5 GB per month. In a typical month you stream about 10 hours of music (about 60 MB per hour) and watch about 4 hours of standard video (about 700 MB per hour). Does the plan survive?",
      steps: [
        "Music: 10 hours x 60 MB per hour = 600 MB.",
        "Video: 4 hours x 700 MB per hour = 2,800 MB.",
        "Total so far: 600 + 2,800 = 3,400 MB. Convert to GB: 3,400 divided by 1,000 = 3.4 GB.",
        "Compare with the plan: 3.4 GB against 5 GB leaves 1.6 GB — about 1,600 MB — for browsing, messages, and maps. The plan survives, with room but not luxury: one extra film-length video (about 1.5 GB) would nearly finish it.",
        "Verify the video figure, since it dominates: 4 x 700 = 2,800, and 2,800 MB = 2.8 GB; adding music's 0.6 GB gives 3.4 GB. The two routes agree, and the budget's lesson stands: on a small plan, video is the decision that matters.",
      ],
    },
  ],
};
