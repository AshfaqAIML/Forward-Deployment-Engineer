// Course 1 (lit1) — Chapter 3 content, part A.
// Chapter: "How Does a Computer Work?" (Module 1 — Getting to Know
// Computers). Binary arithmetic verified in lit1_m1_math_check.py.

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    chapter: "How Does a Computer Work?",
    coverTitle: "How Does a Computer Work?",
    coverMeta: [
      "Module 1 — Getting to Know Computers · Chapter 3 of 5",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Chapters 1-2 (the four stages; why we use computers)",
      "Date: 1 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Chapter 3: How does a computer work? · FDE Academy",
    intro: {
      para: "Chapters 1 and 2 treated the computer as a helpful black box: information went in, results came out, and the inside was nobody's business. This chapter opens the box. Not to repair it — but because the inside is simpler than the outside suggests, and knowing it removes the last of the mystery.",
      para2: "The inside story has two halves. First: the machine runs on electricity, and electricity inside a computer is organized into billions of tiny switches, each simply on or off. Second: a program is a list of very small instructions, and the processor's whole life is taking one instruction at a time, working out what it means, and doing it — then repeating, billions of times per second. Switches and a list: that is the entire secret.",
      para3: "Three lessons carry the story. Lesson 1 follows the processor through its endless routine, the instruction cycle. Lesson 2 shows how on-off switches count — the binary system — and why that single idea holds every photo, song, and word you own. Lesson 3 walks one complete program from its list of instructions to the moment it becomes a running app on your screen.",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. As before, words already defined in Chapters 1-2 are not repeated; this table is only for the new ones.",
    workedIntro: "The worked examples below each move one step at a time, showing every calculation. The binary examples in particular are worth copying onto paper and repeating yourself — binary is a skill of the hand as much as of the eye.",
  },

  objectives: [
    "Describe the instruction cycle: fetch, decode, execute — and say that it repeats billions of times per second.",
    "Explain what a processor speed like 2.5 GHz means in plain words.",
    "Explain what a switch is inside a computer, and how on and off become the digits 1 and 0.",
    "Count in binary using two and three positions, and convert small binary numbers to ordinary numbers.",
    "Explain why everything in a computer — text, photos, sound — can be stored as patterns of 1s and 0s.",
    "Describe what a program's instructions are like, and how they differ from human instructions.",
    "Trace, in order, what happens from double-tapping an app icon to seeing its first screen.",
  ],

  familiar: {
    paras: [
      "You have already met the clerk: the processor who takes one instruction at a time and does it exactly. This chapter finally answers the question every learner asks next: what do those instructions actually look like, and what is the clerk made of?",
      "Start with something you can feel. Find the nearest light switch. It has two positions: on, and off. Nothing in between — no half-on. That two-position honesty is the deepest fact about computers. Every tiny part inside a modern machine is, at bottom, a switch like that one: on or off. A computer is a pile of billions of light switches, plus a scheme for reading them.",
      "Now the scheme. With one switch you can signal two things: off means one thing, on means another. With two switches you get four patterns: off-off, off-on, on-off, on-on. Ten switches give over a thousand patterns. Thirty switches give over a billion. With enough switches, and agreement on what each pattern means, you can write down anything: numbers, letters, colours, sounds. This chapter teaches you that scheme, step by step.",
    ],
    transition: "We begin with the routine the clerk follows all day, every day — the instruction cycle.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — The instruction cycle: the processor's routine",
      paras: [
        "The processor's life is the least glamorous routine in the world, repeated with more reliability than anything humans have built. This lesson walks through one lap of it, then multiplies by billions. After this lesson, phrases like 2.5 GHz on a shop label will never again be noise to you.",
      ],
      concepts: [
        {
          term: "The instruction — a very small order",
          what: "An instruction is one tiny command in a processor's language, such as: add these two numbers, copy this value there, or jump to a different place in the list.",
          why: "Programs feel enormous and clever, but underneath they are long lists of these very small orders. Knowing the smallness of the pieces is what makes the machine believable rather than magical.",
          how: "Think of the smallest useful sentence you could say to a very obedient worker: take box 4. Add box 7. Put the answer in box 9. Each sentence is one instruction. A program to show one photograph is thousands of such sentences; a whole app is millions. The processor's language has only a few dozen kinds of sentence — it is the length of the lists, not the richness of the language, that makes software powerful.",
          where: "Every program you have ever run, from a calculator to a game, is this kind of list. When Chapter 1 said the computer is literal, this is the layer of literalness: each instruction means exactly one thing.",
          connects: "Instructions live in memory while the program runs — the clerk's desk from Chapter 1. The cycle below is how the clerk walks along that list.",
        },
        {
          term: "Fetch — pick up the next instruction",
          what: "Fetch means the processor reads the next instruction from the list in memory — like a cook's eyes moving to the next line of the recipe.",
          why: "The processor cannot act on an instruction it has not yet collected. Something must always bring the next line into the clerk's hands.",
          how: "The processor keeps a simple pointer — think of a bookmark — saying where the next instruction is. Fetch copies that instruction from memory into the processor, and moves the bookmark forward, ready for next time. This takes a fraction of a fraction of a second.",
          where: "It happens for every single instruction of every single program, including the operating system idling in the background and the game rendering sixty frames a second.",
          connects: "Fetch is step one of three. The fetched instruction is raw — a pattern of bits the processor cannot act on until it is understood, which is the next step.",
        },
        {
          term: "Decode — work out what the instruction asks for",
          what: "Decode means the processor examines the fetched pattern and works out which of its few dozen kinds of instruction this is, and what boxes or numbers it refers to.",
          why: "The fetched instruction is just a pattern of on-off switches. It has no meaning until the processor interprets it against its own fixed list of possible orders.",
          how: "Return to the obedient worker: you hand the worker a card with a code on it. The worker looks the code up on a small chart they know by heart — 27 means add, with the two numbers named after it. That lookup is decoding. It is built into the processor's circuits, so it costs almost no time — but it is a real step, and no instruction can skip it.",
          where: "Every instruction, no exceptions. Decode is where the pattern 1-0-1-1 becomes the sentence add these.",
          connects: "Decode is step two. Only after it does the processor know what to do — which is execute, the final step of the lap.",
        },
        {
          term: "Execute — do that one small thing",
          what: "Execute means carry out the decoded instruction: the addition happens, the copy happens, or the bookmark jumps to a new place in the list.",
          why: "This is the only step where work in the world actually gets done. Fetch and decode are preparation; execute is the action.",
          how: "The processor's circuits — those billions of switches — are set to work: numbers flow through adding circuits, or a value travels to memory, or the bookmark is changed. Then, immediately, the lap begins again: fetch the next instruction. There is no pause, no reflection, no tea. The loop in Figure 3.1 is the truest picture in this whole book.",
          where: "The letter appearing when you press a key is thousands of executed instructions later. The photo on your screen, millions. Each one went fetch, decode, execute.",
          connects: "Execute closes the lap, and the cycle restarts. The speed of the laps is the next idea — and it explains those GHz numbers on every price tag.",
        },
        {
          term: "Speed — what 2.5 GHz honestly means",
          what: "A processor's speed, printed in GHz (gigahertz), counts how many billions of basic cycles the processor can attempt per second. Hertz means cycles per second; giga means one billion.",
          why: "Shop labels quote this number loudly, and beginners either ignore it or worship it. Knowing what it measures — and what it does not — makes you a calmer buyer than most.",
          how: "One GHz is one billion cycles per second. 2.5 GHz means two and a half billion. To feel the size: if a machine could keep count at one cycle per second, one billion seconds would take about 31.7 years — the calculation is in this chapter's worked examples. And a small honest note: modern processors do several things at once per cycle, so GHz is a fair measure of the rhythm, not a complete measure of the work. That is why a newer 2 GHz chip can honestly beat an older 3 GHz one.",
          where: "Every computer, phone, and console specification sheet. Also every technology news article about faster chips.",
          connects: "Speed was Chapter 2's first reason people use computers. Now you can name its source: billions of fetch-decode-execute laps per second, each lap doing one very small thing.",
        },
      ],
      figure: {
        file: "lit1_ch3_fig1_cycle.png",
        caption: "Figure 3.1 — The instruction cycle: fetch, decode, execute — then again, billions of times every second.",
        reading: [
          "Reading the picture: three boxes across the top — FETCH (pick up the next instruction), DECODE (work out what it asks for), EXECUTE (do that one small thing). The arrows run left to right through the three.",
          "The orange arrow curving underneath is the important one: after execute, the cycle returns to fetch and never stops. The box at the bottom is the program itself — the list of instructions, in order, in memory — which the cycle walks along.",
          "The line at the very bottom converts the picture into the shop-label number: a speed of one GHz means one billion of these laps per second. When you next see 2.5 GHz on a price tag, picture this loop running two and a half billion times between two of your heartbeats.",
        ],
      },
      exercise: {
        title: "Exercise — Count the clerk's laps",
        task: "A processor runs at 2.5 GHz and needs about 100 cycles to do the work of showing one letter on the screen after you press a key. On paper: (1) write what 2.5 GHz means in cycles per second; (2) work out how long 100 cycles take; (3) say what the processor does between your keypress and the letter appearing. Note: several steps here are deliberately rough — engineers call this an estimate, and saying so is part of the answer.",
        hint: "Cycles per second is the speed; time for one cycle is 1 divided by that speed; time for 100 is 100 times more. For part (3), name the three steps of the cycle and repeat.",
        solution: [
          "2.5 GHz means 2.5 billion cycles per second — that is 2,500,000,000 laps of fetch-decode-execute every second.",
          "One cycle takes 1 divided by 2,500,000,000 of a second. One hundred cycles take 100 divided by 2,500,000,000 of a second, which is 0.00000004 seconds — four hundred-millionths of a second.",
          "The honest description of those 100 cycles: roughly one hundred laps of the cycle — fetch the next instruction, decode it, execute it — covering the work of noticing the keypress, finding the letter's pattern, and lighting the screen dots.",
          "Check yourself: your part (2) should be far too small to see — that is correct, and it is the point. The reason a keypress feels instant is that hundreds of complete laps fit inside a blink. Your answer should also say the word estimate, because real systems vary — honesty about roughness is an engineering habit, not a weakness.",
        ],
      },
    },
    {
      no: 2,
      title: "Lesson 2 — Switches and the binary system: how a machine counts",
      paras: [
        "Lesson 1 left a question hanging: what is a pattern of on-off switches such that it can mean add or mean the letter A? This lesson answers it. The idea is called binary, it is simpler than it sounds, and it is the single most important idea in this chapter.",
      ],
      concepts: [
        {
          term: "The switch — on or off, nothing between",
          what: "Inside a computer, a switch is a tiny electrical device with exactly two states: current flowing (on) and current not flowing (off). Modern processors contain billions of them, each switching billions of times per second.",
          why: "Two states are not a limitation — they are the source of the machine's reliability. A switch that must be exactly on or exactly off is almost impossible to misread. Ten ambiguous states would invite errors; two honest states do not.",
          how: "By agreement, off is written as the digit 0 and on as the digit 1. That is all the digits there are. Each switch holds one digit, called a bit (short for binary digit). When you read that a photo is so many megabits, you are reading a count of these on-off positions.",
          where: "Every memory location, every instruction, every pixel of every screen — all of it, at the physical bottom, is switches holding 0s and 1s.",
          connects: "This is the physical half of the story. The next idea — counting with two digits — is the scheme that turns billions of dumb switches into everything you see on screen.",
        },
        {
          term: "Binary — counting with only 0 and 1",
          what: "Binary is a way of writing any number using only the digits 0 and 1. Each position is worth twice the one to its right, just as in ordinary numbers each position is worth ten times the one to its right.",
          why: "People use ten digits because we have ten fingers. A switch has two states, so the machine's natural counting system has two digits. Binary is simply the counting system that matches the hardware.",
          how: "Count aloud with one switch: 0, then 1 — then you are out of digits, so add a second position and start again: 10 (which means two), 11 (three), 100 (four). With two positions you get four patterns: 00, 01, 10, 11 — zero, one, two, three. To read a binary number, give each position its worth: in 101, the positions are worth 4, 2 and 1, so 101 means 4 plus 0 plus 1, which is five. The worked examples walk two of these conversions step by step, including 1011 = 8 + 0 + 2 + 1 = eleven.",
          where: "File sizes, memory sizes, network speeds — the whole measuring system of computing sits on binary counting. (Chapter 4 turns the sizes into everyday shopping arithmetic.)",
          connects: "Binary is why Lesson 1's instruction can be a pattern of switches: the pattern 1011 in the processor's circuits decodes as one specific order, because the circuits themselves read 1s and 0s.",
        },
        {
          term: "Patterns for everything — text, colour, and sound as numbers",
          what: "Anything that can be numbered can be stored in switches. Text is stored by numbering the letters; colour by numbering the shades; sound by numbering the air pressure, measured many times per second.",
          why: "This one trick — turn everything into numbers — is why one machine can write letters, edit photos, and play music. The machine never needs new kinds of parts for new kinds of media; it only needs enough switches and an agreed numbering scheme.",
          how: "Take letters: the world agrees that, for example, capital A is number 65, B is 66, C is 67, and so on — an agreed list called a character code. The word CAB becomes 67-65-66, and those numbers become switch patterns. A photo is a grid of dots, each dot a number for its colour. A song is a long, long list of numbers describing the shape of the sound wave, tick by tick. Big files are simply lists with more entries — which is why photos and songs are measured in millions of bytes while a short note is measured in thousands.",
          where: "Every message you send, every photo you take, every song you stream — all of it numbers, all of it switch patterns, all of it 0s and 1s.",
          connects: "This idea completes Chapter 1's storage stage: the filing cabinet stores numbers, and the numbering schemes are what make the numbers meaningful again when they come back out.",
        },
        {
          term: "From bits to bytes — the words for counting switches",
          what: "One switch's digit is a bit. Eight switches together make a byte — one byte can hold 256 different patterns, which is enough for one letter with room to spare. Large collections get the names kilobyte (about a thousand bytes), megabyte (about a million), and gigabyte (about a billion).",
          why: "Nobody wants to say I need four billion switches for my photos. The words bit, byte, kilobyte, megabyte, gigabyte let us speak about billions of switches in one comfortable breath.",
          how: "Eight switches give 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 patterns — that calculation is verified in this chapter's examples. One of those patterns means capital A, another means question mark, and so on. When a file says 2 KB, it means about two thousand bytes — about sixteen thousand switches, holding roughly a page of plain text.",
          where: "File sizes on every device; storage capacities on every box in every shop; data allowances on every phone plan.",
          connects: "Chapter 4 is built almost entirely on this idea — it turns KB, MB, and GB into practical shopping and storage arithmetic, so the words you meet here become tools there.",
        },
      ],
      figure: {
        file: "lit1_ch3_fig2_switches.png",
        caption: "Figure 3.2 — Two switches make four patterns. With only 0 and 1, the machine counts everything.",
        reading: [
          "Reading the picture: four boxes across, each showing a pair of switch positions and the digits they stand for. Left to right: off-off is 0 0 (count zero), off-on is 0 1 (one), on-off is 1 0 (two), on-on is 1 1 (three). Under each box, the words say which switch is on and which is off, and the count the pattern represents.",
          "The middle lines do the small arithmetic: one switch gives 2 patterns, two give 2 x 2 = 4, ten give 1,024. The pattern count grows fast — that is how a few dozen switches become enough to name every letter and more.",
          "Use the picture actively: cover the count words and read the four patterns aloud as zero, one, two, three. If you can do that, you have counted in binary — genuinely — and the rest of this lesson is only more of the same.",
        ],
      },
      exercise: {
        title: "Exercise — Your first binary conversions",
        task: "Convert these binary numbers to ordinary numbers, showing the position values you used: (1) 101; (2) 110; (3) 1011. Then convert the ordinary number 7 into binary, using positions worth 4, 2 and 1. Show every step on paper.",
        hint: "Positions from the right are worth 1, 2, 4, 8. Write the worth under each digit, multiply, and add. For 7: try to build it out of 4, 2 and 1 — which do you need, and which can you skip?",
        solution: [
          "101: positions from the right are worth 1, 2, 4. So 101 = (1 x 4) + (0 x 2) + (1 x 1) = 4 + 0 + 1 = 5.",
          "110: = (1 x 4) + (1 x 2) + (0 x 1) = 4 + 2 + 0 = 6.",
          "1011: positions worth 8, 4, 2, 1 from the left: (1 x 8) + (0 x 4) + (1 x 2) + (1 x 1) = 8 + 0 + 2 + 1 = 11.",
          "Building 7: you need a 4, a 2 and a 1, and no 8 — 4 + 2 + 1 = 7 — so every position is on: 111. Check by converting back: (1 x 4) + (1 x 2) + (1 x 1) = 7. The round trip agrees, so the answer is trusted.",
          "Score yourself: if all four came out right with the position values written down, you have done today what first-week computer science students do. If any slipped, re-read Figure 3.2 and try again tomorrow — binary clicks on the second or third meeting, almost always.",
        ],
      },
    },
  ],
};
