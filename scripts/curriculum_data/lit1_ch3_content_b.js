// Course 1 (lit1) — Chapter 3 content, part B: Lesson 3, terminology,
// worked examples.

module.exports = {

  lessons: [
    {
      no: 3,
      title: "Lesson 3 — From list to app: one program's journey",
      paras: [
        "You now know the two halves of the secret: switches that hold 0s and 1s, and a processor that endlessly fetches, decodes, and executes lists of tiny instructions. This lesson joins the halves into one story — the journey of a program from a file asleep in storage to a living app on your screen.",
      ],
      concepts: [
        {
          term: "A program is a list, stored like everything else",
          what: "A program on your device is a file in storage — a long, long list of instructions written as 0s and 1s, no different in kind from a photo file or a song file.",
          why: "Beginners often imagine programs as some special living kind of content. They are not. A program is stored data whose numbers happen to be instructions. This is why programs can be copied, updated, and deleted exactly like photos — and why a careless download can be dangerous: a file of instructions, run by mistake, is still instructions.",
          how: "When you tap an app's icon, the operating system (the manager, from Chapter 1) copies the program's list from storage into memory — the clerk's desk. Why copy it? Because memory, the desk, is fast: the processor fetches instructions from the desk at full speed, while walking to the filing cabinet for every instruction would slow everything to a crawl.",
          where: "Every app you have ever installed: asleep in storage until tapped, copied to memory when run, and removed from the desk when closed (the cabinet copy remains — that is why the app is still installed tomorrow).",
          connects: "This is Chapter 1's memory-versus-storage distinction doing real work. It also explains the classic advice to close unused programs: each running program occupies desk space, and a crowded desk serves everyone slowly.",
        },
        {
          term: "The tap — starting the journey",
          what: "Tapping an app icon is an input event: the screen notices where your finger landed and tells the operating system, which starts the app.",
          why: "Nothing runs until something asks. The tap is the request that wakes the manager and sets the whole chain in motion.",
          how: "Step by step: the touchscreen senses the tap (input). The operating system checks which app owns that spot on the screen (the manager consulting its lists). It finds the program file in storage, copies the list into memory, and tells the processor where to begin. From that instant, the processor is in the cycle — fetch, decode, execute — walking the app's list.",
          where: "Every app launch on every phone, tablet, and computer; double-clicking an icon on a desktop is the same event with a different finger movement.",
          connects: "Input, the first of Chapter 1's four stages, is where the journey starts. Notice how the stages reappear the moment we look closely: the tap is input; the copying and running is processing; the first screen is output.",
        },
        {
          term: "The first screen — millions of laps later",
          what: "The app's opening screen appears because the processor has, by now, executed the instructions that paint it: loading the app's colours, laying out its buttons, filling in its name.",
          why: "A screen is not announced; it is built, instruction by instruction. Seeing this makes the machine's speed tangible: a screen you would call instant is millions of completed laps of the cycle.",
          how: "Each dot on the screen (a pixel) gets a number for its colour — Lesson 2's numbering scheme at work. The app's instructions set those numbers across the whole grid, then hand the finished frame to the operating system, which passes it to the screen hardware: output. For a smooth animation, the whole frame is rebuilt many times per second, which is why games with rich moving pictures need faster processors than a notes app ever will.",
          where: "Every app opening, every video frame, every scroll of a page — each is a freshly built grid of coloured dots, built from a list of instructions.",
          connects: "Output, stage three of the four, closes the visible half of the journey. The app meanwhile keeps its settings and your data in storage, stage four — the circle of Chapter 1 is now visible at full detail.",
        },
        {
          term: "Why the machine sometimes waits — the honest limits",
          what: "Even a machine doing billions of laps per second can be slow: when many programs crowd the desk, when the list must fetch things from the slow cabinet, or when the work is genuinely enormous.",
          why: "Beginners who know the machine is fast are confused when it stalls. The stall always has one of a few honest causes, and each can be named without any mystery.",
          how: "Cause one: a crowded desk — many running programs sharing memory and processor attention; the fix is closing what you do not need. Cause two: cabinet trips — loading a large photo or video from storage is limited by the drive, not the processor; the fix is patience or a faster drive. Cause three: genuinely big work — a video editing export or a huge search may be billions of billions of laps; the fix is waiting, or one day, writing smarter programs. Chapter 2's partnership applies even here: knowing which cause is acting is a judgement, and it is yours.",
          where: "The spinning symbol while a big file opens. The phone warming during a long game. The pause while twenty browser tabs argue over the desk.",
          connects: "This is troubleshooting thinking, seeded early. The full skill arrives in later chapters, but its grammar — which stage, which resource, which cause — starts here.",
        },
      ],
      exercise: {
        title: "Exercise — Tell the whole story",
        task: "On paper, tell the story of opening your messages app, from finger to first screen, in your own words. Use every one of these terms at least once: input, operating system, storage, memory, fetch, decode, execute, output, pixel. Ten to fifteen sentences. Then mark each term you used with a small tick.",
        hint: "Follow the journey in order: the tap, the manager's decision, the copy from cabinet to desk, the cycle walking the list, the frame of pixels, and where your messages themselves were all along.",
        solution: [
          "A model story: My finger taps the icon, and the touchscreen reports it as input. The operating system — the manager — works out which app owns that icon and finds its file in storage. It copies the program's list of instructions into memory, the clerk's fast desk. The processor begins its endless routine: it fetches an instruction, decodes it, executes it, and repeats — billions of laps each second. Among the first instructions are ones that read my saved messages from storage and ones that build the opening screen: every pixel gets its colour number. The finished frame goes to the screen as output, and I see my list of conversations. The app keeps running from memory; my messages stay safe in storage; and the whole journey took less time than one blink.",
          "Check your ticks: nine terms, nine ticks. If any term is missing, your story skipped a stage — re-read the lesson's journey and patch the gap.",
          "The deeper check: your story should show all four of Chapter 1's stages (input, processing, output, storage) wearing their new, detailed clothes. If you can tell it fluently, you own this chapter.",
        ],
      },
    },
  ],

  terminology: [
    ["instruction", "one tiny command in the processor's language, such as add these two numbers or copy this value"],
    ["instruction cycle", "the processor's endless routine: fetch the next instruction, decode it, execute it, then repeat"],
    ["fetch", "the step where the processor picks up the next instruction from memory"],
    ["decode", "the step where the processor works out which kind of instruction this is and what it refers to"],
    ["execute", "the step where the instruction is actually carried out"],
    ["hertz (Hz)", "cycles per second; gigahertz (GHz) means one billion cycles per second"],
    ["gigahertz (GHz)", "the speed unit on processor labels: billions of instruction-cycle attempts per second"],
    ["switch", "a tiny electrical part inside a computer with exactly two states: on or off"],
    ["bit", "one switch's digit — a single 0 or 1; short for binary digit"],
    ["binary", "the counting system that uses only the digits 0 and 1, matching the two states of a switch"],
    ["byte", "a group of eight bits, able to hold 256 different patterns — about one letter"],
    ["pixel", "one dot of the screen; screens are grids of pixels, each showing one colour"],
    ["character code", "the agreed numbering scheme that gives each letter a number (for example capital A is 65)"],
    ["estimate", "a deliberately rough calculation, useful for size and comparison; engineers say so out loud when using one"],
  ],

  workedExamples: [
    {
      title: "Worked example 1 — Converting binary 1011, step by step",
      setup: "The processor's circuits hold the pattern 1-0-1-1. What ordinary number is this, and how do we know?",
      steps: [
        "Write the pattern with room underneath: 1 0 1 1, four positions.",
        "Label each position with its worth, starting from the right: the first is worth 1, then 2, then 4, then 8. (Each position is worth twice its right-hand neighbour — that is the whole rule of binary.)",
        "Multiply each digit by its worth: (1 x 8), (0 x 4), (1 x 2), (1 x 1). Write the four products: 8, 0, 2, 1.",
        "Add the products: 8 + 0 + 2 + 1 = 11. The pattern 1011 means eleven.",
        "Verify by counting up in binary from 8: 1000 is eight, 1001 is nine, 1010 is ten, 1011 is eleven. Two independent routes agree, so the conversion is trusted.",
      ],
    },
    {
      title: "Worked example 2 — How many patterns do eight switches make?",
      setup: "One byte is eight switches. Why is one byte enough for every letter, and where does the number 256 come from?",
      steps: [
        "Start small and watch the pattern. One switch: 2 patterns (0, 1). Two switches: 2 x 2 = 4 patterns (00, 01, 10, 11). Three switches: 2 x 2 x 2 = 8 patterns.",
        "See the rule: each added switch doubles the count, because the new switch can be off or on for every existing pattern.",
        "Continue to eight: 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 patterns.",
        "Compare with the need: even a generous alphabet with capitals, small letters, digits and punctuation totals far fewer than 256 marks. One byte holds any of them with room to spare — that is why text is measured in bytes and each letter takes exactly one.",
        "Verify the size claim a second way: the character code from 0 to 255 fits in one byte because 255 is the largest number eight positions can hold (1+2+4+8+16+32+64+128 = 255). The two views agree.",
      ],
    },
    {
      title: "Worked example 3 — One billion seconds",
      setup: "A 1 GHz processor attempts one billion cycles per second. To feel what a billion is: how long would one billion seconds be, counting one per second?",
      steps: [
        "Gather the facts: one minute is 60 seconds; one hour is 60 minutes, so 60 x 60 = 3,600 seconds; one day is 24 hours, so 24 x 3,600 = 86,400 seconds. Using the year of 365.25 days (the quarter day is why leap years exist), one year is 365.25 x 86,400 = 31,557,600 seconds.",
        "Divide: one billion seconds is 1,000,000,000 divided by 31,557,600, which is about 31.7 years.",
        "Say the conclusion in one sentence: a 1 GHz processor attempts in one second what a human counting one-per-second would need about 31.7 years to attempt.",
        "Keep the honesty: this is an estimate (we rounded to 31.7), and it compares cycle attempts, not finished tasks — a real instruction usually needs several cycles. Even so, the picture stands: the machine's rhythm is not merely fast; it is a different order of existence.",
        "Verify the rounding: 31.6881 rounds to 31.7 at one decimal place. The arithmetic is in the chapter's math check and was computed, not remembered.",
      ],
    },
  ],
};
