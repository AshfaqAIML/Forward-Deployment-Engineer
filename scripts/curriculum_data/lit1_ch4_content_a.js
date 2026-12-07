// Course 1 (lit1) — Chapter 4 content, part A.
// Chapter: "Input, Processing, Output and Storage" (Module 1 — Getting
// to Know Computers). All storage arithmetic 1000-based, verified in
// scripts/lit1_m1_math_check.py.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    chapter: "Input, Processing, Output and Storage",
    coverTitle: "Input, Processing, Output and Storage",
    coverMeta: [
      "Module 1 — Getting to Know Computers · Chapter 4 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-3 (the four stages; the partnership; bits and bytes)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Chapter 4: Input, processing, output and storage · FDE Academy",
    intro: {
      para: "Chapter 1 gave you four words — input, processing, output, storage — and promised they described every computer ever built. This chapter keeps that promise in full. Each stage gets its own careful lesson: what belongs to it, which devices serve it, and where it shows its edges.",
      para2: "The chapter also teaches the fourth stage's arithmetic: how information is measured in bytes, and what KB, MB, and GB honestly mean. With those three letters you can answer real shopping questions — whether 16 GB is enough, why a phone fills up, whether a plan's data allowance will survive the month.",
      para3: "Three lessons carry the chapter. Lesson 1 takes the first two stages, input and processing, at close range. Lesson 2 takes output and storage, and climbs the units ladder from one byte to one gigabyte. Lesson 3 joins the stages into one flowing journey and shows what happens when a stage reaches its limit.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The measuring words — kilobyte, megabyte, gigabyte — are the ones to keep for life; the rest serve this chapter and the next.",
    workedIntro: "The worked examples below are the chapter's most practical arithmetic: converting units, counting photos on a phone, and surviving a month on a data plan. Each one shows every step and checks the answer a second way.",
  },

  objectives: [
    "Define each of the four stages precisely, and sort any device or event into its stage.",
    "Name the main input devices, processing parts, output devices, and storage devices.",
    "Explain the difference between memory (temporary, fast, cleared at power-off) and storage (permanent, slower, survives power-off).",
    "Convert between bytes, KB, MB, and GB using the thousand-based ladder.",
    "Estimate how many photos, songs, or films fit in a given storage size.",
    "Read a data plan or a storage label and explain it to another person.",
    "Diagnose, in stage terms, why a task feels slow or a device feels full.",
  ],

  familiar: {
    paras: [
      "Think of a restaurant you can watch from your table. Orders arrive from customers (that is the input). The kitchen works on them — chopping, cooking, plating (that is the processing). Finished plates leave the kitchen and reach the tables (that is the output). And the recipes, the stock records, and tomorrow's bookings are kept safely in the office (that is the storage).",
      "The restaurant gives you two more gifts beyond the picture. First, a slow evening is always explainable: orders arrive faster than the kitchen can cook, or a needed ingredient is far away in the storeroom. Second, the kitchen has a bench — a small working surface cleared every night — separate from the storeroom shelves, which keep everything permanent. The bench is memory; the storeroom is storage; and confusing the two is how beginners misdiagnose almost every slow evening.",
      "This chapter walks the whole restaurant slowly. You have met all four words before; the difference now is closeness. By the end you will sort any device into its stage on sight, and do the arithmetic of the storeroom — the bytes — with confidence.",
    ],
    transition: "We start at the front of the house, with everything that arrives: input, and then the kitchen itself: processing.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — Input and processing: the front of the house",
      paras: [
        "Two stages share this lesson because they sit next to each other in every real event: something arrives, and then something is done about it. We take them in order, slowly, with real devices named throughout.",
      ],
      concepts: [
        {
          term: "Input in full detail",
          what: "Input is every piece of information that crosses from the world into the machine: key presses, taps, clicks, movements, spoken words, light through a camera lens, sound through a microphone, paper through a scanner.",
          why: "Input is the gate to everything. A machine with no input can run but cannot serve — like a kitchen that cooks only its own favourite dish. And a blocked or broken input stops the whole chain, whatever the state of the rest.",
          how: "Each input device is a translator between a human action and the machine's numbers. The keyboard: each key press sends its code — Chapter 3's numbering — into the machine. The touchscreen: it senses where your finger lands, dividing the glass into a grid and reporting the touched cell, many times per second. The camera: it measures the light falling on a grid of tiny sensors and produces a number for each dot — a photo is born as a list of numbers, before you ever see it. The microphone: it measures the air pressure thousands of times per second and writes those measurements down.",
          where: "Writing a message (keys), scrolling a page (touch), a video call (camera and microphone together), scanning a document (light sensors), a shop's bar-code reader (a laser reading stripes).",
          connects: "Input is stage one of the four. Notice how Chapter 3 secretly prepared this lesson: a camera's photo arriving as numbers is binary made visible — the world itself is translated into switch patterns at the gate.",
        },
        {
          term: "The input devices you will actually meet",
          what: "The input devices of daily life are few: keyboard, mouse or trackpad, touchscreen, microphone, camera, and scanner. Learn these six and you can name the input side of almost any machine you meet.",
          why: "Naming devices by stage is the beginning of describing problems — and of buying wisely. Is this new gadget an input device, an output device, or storage? The question sorts a shop's whole shelf into three neat piles.",
          how: "Run the six through the restaurant test: each one is a waiter — it carries something from the world to the kitchen. The keyboard and mouse carry commands. The touchscreen carries both commands and positions. The microphone and camera carry the world itself, translated to numbers. The scanner carries paper. None of them cooks; they only deliver.",
          where: "Your phone alone holds four of the six: touchscreen, microphone, camera — and its keyboard is software drawn on the screen, which is a lovely sign of how the same job can be done by different devices.",
          connects: "In Lesson 3's journey you will watch these devices hand their information to the processor. The handover point — where input becomes processing — is the boundary we cross next.",
        },
        {
          term: "Processing in full detail",
          what: "Processing is the stage where the machine works on its input: comparing, adding, sorting, copying, deciding, transforming. It is the kitchen, and its head chef is the processor — the CPU you met as the clerk in Chapter 1 and revisited as the instruction cycle in Chapter 3.",
          why: "Input without processing is noise arriving nowhere. Every useful thing a computer has ever done to earn its place in your life — Chapter 2's four reasons — was done in this stage.",
          how: "Chapter 3 gave the mechanism: the processor fetches, decodes, and executes billions of tiny instructions per second. This chapter adds the ingredients: the numbers being worked on sit in memory — the kitchen bench — where the processor can reach them at full speed. Processing is the cycle plus the bench plus the data, running together from the moment a task starts until it ends.",
          where: "Adding a column, sharpening a photo, checking a password against the rules, compressing a video so it fits through a network, deciding which dot on screen should light up next.",
          connects: "Processing sits between input and output in every chain. Its speed sets the rhythm of the whole machine — but its health depends on the bench (memory) and the storeroom (storage), which is exactly why a slow machine is not always a slow processor.",
        },
        {
          term: "Memory and processing — the bench beside the cook",
          what: "Memory (RAM) is the processor's working space: fast, temporary, and cleared when power goes off. It holds the running programs and the data they are working on right now.",
          why: "Chapter 3 explained why: executing straight from storage would mean a slow cabinet walk for every instruction. The bench makes speed possible. This lesson adds the user's side: the bench is why closing programs helps, and why unsaved work dies with a power cut.",
          how: "Picture the bench in use. You open a photo editor: the program's list is copied onto the bench. You open a photo: its numbers are copied onto the bench too. You edit: the processor works on the bench copies at full speed. Nothing is permanent yet — the edited photo exists only on the bench until you save, which walks it to the storeroom. Lose power now and the bench is wiped: the original photo survives in storage, but your edits do not. That is not a fault; that is what a bench is.",
          where: "The edits lost when a laptop dies mid-lesson. The twenty open browser tabs making everything crawl. The advice — close what you are not using — being bench management, said in plain words.",
          connects: "Memory is the fourth new word of this chapter's glossary and the most misused in shops. It is not storage, however often the two share the letters GB. The next lesson climbs that ladder carefully and keeps the two apart.",
        },
      ],
      exercise: {
        title: "Exercise — Sort the devices",
        task: "Sort these eight items into the four stages, writing which stage each serves: (1) a printer; (2) a camera; (3) the CPU; (4) a USB drive; (5) a microphone; (6) speakers; (7) RAM; (8) a scanner. Then write one sentence for each of the two tricky ones — the USB drive and RAM — explaining what makes them different despite both holding information.",
        hint: "Ask what each item does, not what it is made of. The two tricky ones both hold information — but one hands it to the processor fast and forgets at power-off, and the other keeps it safely with no power at all.",
        solution: [
          "1 printer — output. 2 camera — input. 3 CPU — processing. 4 USB drive — storage. 5 microphone — input. 6 speakers — output. 7 RAM — processing-side working space (memory). 8 scanner — input.",
          "The tricky pair: RAM is the bench — fast, temporary, wiped at power-off, serving the processor's immediate work. A USB drive is a portable storeroom shelf — slower, permanent without power, serving long-term keeping. Both measured in bytes; completely different jobs.",
          "Check yourself: eight sorted, plus two sentences that use the words temporary and permanent (or bench and storeroom). If you wrote fast versus big as the difference, sharpen it — speed is a clue, but permanence at power-off is the real dividing line.",
        ],
      },
    },
  ],
};
