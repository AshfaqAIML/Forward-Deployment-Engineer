// Course 1 (lit1) — Chapter 3 content, part C: visual learning, practical
// application, common mistakes, guided practice, independent exercises,
// revision summary, engineering connection.

module.exports = {

  visual: {
    intro: "This chapter leans on two pictures, and both are worth more than a glance. The first — the instruction cycle — is the machine's heartbeat, and it returns in every later chapter where speed or programs appear. The second — two switches making four patterns — is the seed of all binary understanding; if you keep only one image from this chapter in your mind for years, keep that one.",
    figures: [
      { number: "Figure 3.1", ref: "Lesson 1", note: "The instruction cycle: FETCH (pick up the next instruction), DECODE (work out what it asks for), EXECUTE (do that one small thing) — then the orange arrow loops back, forever. The bottom box is the program: the list of instructions in memory that the cycle walks along." },
      { number: "Figure 3.2", ref: "Lesson 2", note: "Two switches, four patterns: 00, 01, 10, 11 — counting zero to three with only the digits 0 and 1. One switch gives 2 patterns; two give 2 x 2 = 4; ten give 1,024. Every photo, song, and word in the machine is a very long row of these two digits." },
    ],
    tables: [
      "One table supports this chapter: the binary practice table in Guided practice, where you convert four patterns yourself using position values. Its columns walk you through exactly the method the worked examples demonstrated — worth, digit, product — so the table itself teaches the method as you fill it.",
    ],
  },

  practical: [
    "Reading specification labels: 2.5 GHz now translates in your head to two and a half billion cycle attempts per second — a rhythm measure, not a complete worth measure. You can hear a sales pitch and calmly ask what the processor is fast at.",
    "Understanding file sizes: a photo of 2 MB is about two million bytes, roughly sixteen million switch patterns. Numbers like this stop being decoration and become a sense of scale.",
    "Choosing devices calmly: knowing that a crowded desk (memory) slows the machine more often than the processor's rhythm does, you will spend on memory and storage before chasing the last half-GHz.",
    "Explaining to others: the light-switch explanation of binary is one you can give at a kitchen table with two actual switches. Teaching it doubles your own grip on it — try it on someone this week.",
    "Seeing through magic: no app is a living thing. It is a list of small instructions asleep in storage until tapped. This demystifies software, and it is the beginning of healthy caution around downloaded files — a list of instructions does not need your permission to be a list of instructions.",
  ],

  mistakes: [
    { mistake: "Thinking binary is a different kind of number.", why: "Binary looks like a secret code, so learners treat it as an advanced topic separate from ordinary numbers. It is not separate: 101 in binary and 5 in ordinary digits are the same quantity written in two costumes — like 5 and V.", fix: "Always read binary through position values (1, 2, 4, 8 from the right). Do the conversions on paper until the costume-change feels ordinary. The worked examples give the exact method to copy." },
    { mistake: "Believing a faster GHz always means a faster computer.", why: "The GHz number is the loudest on the label, so it gets treated as the whole story. But speed also depends on memory size, storage speed, and how cleverly the processor uses each cycle.", fix: "Read GHz as the machine's heartbeat rhythm — necessary, but not sufficient. Ask the partnership question: what will I actually do with it? A notes app cannot feel the difference between 2 and 3 GHz; a video editor can." },
    { mistake: "Imagining programs as alive, or as a special kind of content.", why: "Apps respond so smoothly that beginners picture something living inside the machine. But a program is a stored file — a long list of small instructions — and being stored is exactly what makes it copyable, deletable, and, in the wrong hands, dangerous.", fix: "Say it plainly a few times: a program is a file of instructions, asleep until run. Then the safety rules of Chapter 2 (careful clicking) click into place: an unknown attachment is a list of instructions asking to be run." },
    { mistake: "Confusing memory (the desk) with storage (the cabinet) when explaining slowness.", why: "Both are measured in GB, so their names blur. Then every slowdown gets blamed on the wrong part, and money gets spent fixing what is not broken.", fix: "Use the clerk picture strictly: crowding on the desk is a memory problem (close programs); slow walks to the cabinet are a storage problem (big files loading). Name the cause before acting — that habit is worth more than any upgrade." },
    { mistake: "Treating estimates as exact answers.", why: "Beginners meet numbers like about 100 cycles per keypress and repeat them as exact facts, then feel betrayed when reality differs. Estimates are tools, not promises.", fix: "Keep the word about attached to every rough number you quote, and say why it is rough. Engineers build bridges of decisions on labelled estimates; they fail only when the label falls off." },
  ],

  guided: [
    {
      title: "Activity 1 — The binary practice table (10 minutes)",
      text: "Copy the table below onto paper and complete the missing cells for the four patterns. The first row is finished as your pattern. Then, underneath, convert the ordinary number 9 to binary using the same position values.",
      tableNote: "Table 1 — Binary conversion practice",
      headers: ["Pattern", "Position values", "Products", "Ordinary number"],
      widths: [18, 30, 28, 24],
      rows: [
        ["1011", "8, 4, 2, 1", "8 + 0 + 2 + 1", "11"],
        ["101", "(fill in)", "(fill in)", "(fill in)"],
        ["110", "(fill in)", "(fill in)", "(fill in)"],
        ["1001", "(fill in)", "(fill in)", "(fill in)"],
      ],
      tableAfter: "Answers for checking: 101 = 4 + 0 + 1 = 5; 110 = 4 + 2 + 0 = 6; 1001 = 8 + 0 + 0 + 1 = 9. For the challenge underneath: 9 needs an 8 and a 1, so its binary is 1001 — which the table's last row just proved from the other direction.",
    },
    {
      title: "Activity 2 — The kitchen-table binary lesson (5 minutes)",
      text: "Take two physical light switches (or two coins: heads is 1, tails is 0). Set all four patterns in turn and say the count aloud: zero, one, two, three. Then add the honest sentence: this is how the machine counts everything. Doing it with your hands settles the idea more firmly than reading it ten times.",
    },
    {
      title: "Activity 3 — The launch observation (10 minutes)",
      text: "Open any app on your phone and watch its opening moments with this chapter's eyes. Notice: the tap (input), the brief wait (the manager copying the list from cabinet to desk, and the cycle beginning its laps), the first screen (a freshly built grid of pixels). Write two sentences about what you saw, using at least two chapter terms. You have just done a first, gentle reading of a real system.",
    },
  ],

  exercises: {
    intro: "Try every exercise before looking at any answer. The nine questions below span all three lessons, and the binary ones want your working shown on paper, not in your head. Answers are collected in the Answer Key section at the very end of this chapter, kept separate so your eyes cannot arrive there by accident.",
    beginner: [
      { q: "B1. Name the three steps of the instruction cycle, in order.", hint: "Figure 3.1's three boxes: pick up, work out, do." },
      { q: "B2. What does one bit hold, and what is a byte?", hint: "One switch's digit; eight of them together." },
      { q: "B3. What does 2.5 GHz mean in plain words?", hint: "Giga means billion; hertz means cycles per second. Say it as a sentence about laps." },
    ],
    intermediate: [
      { q: "I1. Convert binary 110 to an ordinary number, showing the position values.", hint: "From the right, positions are worth 1, 2, 4. Multiply each digit by its worth and add." },
      { q: "I2. Why is a program copied from storage into memory before it runs, rather than being executed straight from storage?", hint: "Think about the desk and the cabinet: which one is the clerk sitting at? What would constant walks to the cabinet cost?" },
      { q: "I3. A friend says: my phone has 128 GB, so it must be really fast. Using this chapter and Chapter 1, explain the two different things GB and GHz measure.", hint: "One counts switch patterns kept (the cabinet); the other counts laps per second (the rhythm). Speed needs both, plus the desk." },
    ],
    challenging: [
      { q: "C1. Using the fact that each added switch doubles the pattern count, work out how many patterns twelve switches can hold. Show your doubling steps, then name something from your own device that might need at least that many.", hint: "Start from eight switches = 256 (worked example 2) and double four more times. For the second half: think about colour shades on a screen.", hint2: "" },
      { q: "C2. An old processor runs at 1 GHz; a new one at 4 GHz. A task takes the old one 8 seconds. If everything else were equal (it never quite is), how long would the new one take — and why must the honest answer carry the words estimate and everything else equal?", hint: "Four times the laps per second suggests one quarter of the time. Then recall what else besides rhythm decides real speed." },
      { q: "C3. Explain to a ten-year-old, in five sentences or fewer, why a photo on a phone is really just switches. Use the words number, pattern, and pixel.", hint: "Follow the chapter's chain: the photo is a grid of dots; each dot is a colour number; each number is a pattern of on-off switches." },
    ],
  },

  revision: [
    "The processor's whole life is the instruction cycle: fetch the next instruction, decode it, execute it — then again. Billions of laps per second; no lap is ever skipped.",
    "A speed of 2.5 GHz means about two and a half billion cycles per second. One billion seconds, counted one per second, is about 31.7 years.",
    "Inside the machine everything rests on switches with exactly two states, on and off — written as the digits 1 and 0. One switch is one bit; eight bits make one byte.",
    "Binary counts with only 0 and 1, each position worth twice the one to its right: 101 = 4 + 0 + 1 = 5. Two switches give four patterns; eight give 256.",
    "Anything can be stored as numbers: letters by agreed codes, colours as per-pixel numbers, sound as a long list of measurements. The machine needs no new parts for new media — only switches and schemes.",
    "A program is a stored file — a long list of tiny instructions. Tapping the icon makes the manager copy the list from storage into memory, and the cycle walks it: the first screen is millions of laps later.",
    "Slowness has honest causes: a crowded desk (memory), slow cabinet trips (storage), or genuinely enormous work. Naming the cause is the human half of the fix.",
    "Before moving on, test yourself without notes: recite the cycle, convert 1011, and tell the tap-to-screen story. If any of the three stumbles, re-read that lesson tonight — Chapter 4 builds directly on bits and bytes.",
  ],

  engineering: [
    "Programming: when you write code in a later school, it will be translated into exactly these lists of tiny instructions. Understanding the cycle is why programmers care about doing less work per task — one clever trick that saves a million laps saves a million laps a second.",
    "Data work: every dataset you will ever open is, physically, switch patterns. The words bit, byte, and binary are not decoration in data jobs; they are the units of the trade, and Chapter 4 turns them into shopping arithmetic.",
    "Artificial intelligence: an AI model is a very long list of numbers — switch patterns — shaped by training. The mystery of what a computer is dissolves here: it does not understand; it executes enormous lists with astonishing speed. That clarity is the beginning of using AI wisely.",
    "FDE work (Forward Deployed Engineering): when our engineers size a solution for a customer, they estimate laps — how much processing, how many bytes, how fast the cabinet must be. The estimate discipline of this chapter (labelled roughness, two-way checks) is exactly the discipline of a deployment plan.",
    "Your next step in this course: Chapter 4 takes the bit and the byte and follows them through the four stages — input, processing, output, and storage — at full size, from keyboard to drive. Everything in this chapter was the how; Chapter 4 is the how much.",
  ],
};
