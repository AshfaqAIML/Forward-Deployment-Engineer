# How Does a Computer Work?

> **Computer Literacy and Digital Fundamentals**
> ****
> Module 1 — Getting to Know Computers · Chapter 3 of 5
> Learner: absolute beginner — very easy English throughout
> Builds on: Chapters 1-2 (the four stages; why we use computers)
> Date: 1 December 2026 · Version 1.0 · Content authoring phase

## Learning objectives

- Describe the instruction cycle: fetch, decode, execute — and say that it repeats billions of times per second.
- Explain what a processor speed like 2.5 GHz means in plain words.
- Explain what a switch is inside a computer, and how on and off become the digits 1 and 0.
- Count in binary using two and three positions, and convert small binary numbers to ordinary numbers.
- Explain why everything in a computer — text, photos, sound — can be stored as patterns of 1s and 0s.
- Describe what a program's instructions are like, and how they differ from human instructions.
- Trace, in order, what happens from double-tapping an app icon to seeing its first screen.

## Introduction

Chapters 1 and 2 treated the computer as a helpful black box: information went in, results came out, and the inside was nobody's business. This chapter opens the box. Not to repair it — but because the inside is simpler than the outside suggests, and knowing it removes the last of the mystery.

## Starting from something familiar

You have already met the clerk: the processor who takes one instruction at a time and does it exactly. This chapter finally answers the question every learner asks next: what do those instructions actually look like, and what is the clerk made of?

Start with something you can feel. Find the nearest light switch. It has two positions: on, and off. Nothing in between — no half-on. That two-position honesty is the deepest fact about computers. Every tiny part inside a modern machine is, at bottom, a switch like that one: on or off. A computer is a pile of billions of light switches, plus a scheme for reading them.

Now the scheme. With one switch you can signal two things: off means one thing, on means another. With two switches you get four patterns: off-off, off-on, on-off, on-on. Ten switches give over a thousand patterns. Thirty switches give over a billion. With enough switches, and agreement on what each pattern means, you can write down anything: numbers, letters, colours, sounds. This chapter teaches you that scheme, step by step.

*We begin with the routine the clerk follows all day, every day — the instruction cycle.*

## Lesson 1 — The instruction cycle: the processor's routine

The processor's life is the least glamorous routine in the world, repeated with more reliability than anything humans have built. This lesson walks through one lap of it, then multiplies by billions. After this lesson, phrases like 2.5 GHz on a shop label will never again be noise to you.

**Terms of this lesson**

**The instruction — a very small order** — An instruction is one tiny command in a processor's language, such as: add these two numbers, copy this value there, or jump to a different place in the list.

- *Why it matters*: Programs feel enormous and clever, but underneath they are long lists of these very small orders. Knowing the smallness of the pieces is what makes the machine believable rather than magical.
- *Where you meet it*: Every program you have ever run, from a calculator to a game, is this kind of list. When Chapter 1 said the computer is literal, this is the layer of literalness: each instruction means exactly one thing.
- *How it works*: Think of the smallest useful sentence you could say to a very obedient worker: take box 4. Add box 7. Put the answer in box 9. Each sentence is one instruction. A program to show one photograph is thousands of such sentences; a whole app is millions. The processor's language has only a few dozen kinds of sentence — it is the length of the lists, not the richness of the language, that makes software powerful.
- *Connects to*: Instructions live in memory while the program runs — the clerk's desk from Chapter 1. The cycle below is how the clerk walks along that list.

**Fetch — pick up the next instruction** — Fetch means the processor reads the next instruction from the list in memory — like a cook's eyes moving to the next line of the recipe.

- *Why it matters*: The processor cannot act on an instruction it has not yet collected. Something must always bring the next line into the clerk's hands.
- *Where you meet it*: It happens for every single instruction of every single program, including the operating system idling in the background and the game rendering sixty frames a second.
- *How it works*: The processor keeps a simple pointer — think of a bookmark — saying where the next instruction is. Fetch copies that instruction from memory into the processor, and moves the bookmark forward, ready for next time. This takes a fraction of a fraction of a second.
- *Connects to*: Fetch is step one of three. The fetched instruction is raw — a pattern of bits the processor cannot act on until it is understood, which is the next step.

**Decode — work out what the instruction asks for** — Decode means the processor examines the fetched pattern and works out which of its few dozen kinds of instruction this is, and what boxes or numbers it refers to.

- *Why it matters*: The fetched instruction is just a pattern of on-off switches. It has no meaning until the processor interprets it against its own fixed list of possible orders.
- *Where you meet it*: Every instruction, no exceptions. Decode is where the pattern 1-0-1-1 becomes the sentence add these.
- *How it works*: Return to the obedient worker: you hand the worker a card with a code on it. The worker looks the code up on a small chart they know by heart — 27 means add, with the two numbers named after it. That lookup is decoding. It is built into the processor's circuits, so it costs almost no time — but it is a real step, and no instruction can skip it.
- *Connects to*: Decode is step two. Only after it does the processor know what to do — which is execute, the final step of the lap.

**Execute — do that one small thing** — Execute means carry out the decoded instruction: the addition happens, the copy happens, or the bookmark jumps to a new place in the list.

- *Why it matters*: This is the only step where work in the world actually gets done. Fetch and decode are preparation; execute is the action.
- *Where you meet it*: The letter appearing when you press a key is thousands of executed instructions later. The photo on your screen, millions. Each one went fetch, decode, execute.
- *How it works*: The processor's circuits — those billions of switches — are set to work: numbers flow through adding circuits, or a value travels to memory, or the bookmark is changed. Then, immediately, the lap begins again: fetch the next instruction. There is no pause, no reflection, no tea. The loop in Figure 3.1 is the truest picture in this whole book.
- *Connects to*: Execute closes the lap, and the cycle restarts. The speed of the laps is the next idea — and it explains those GHz numbers on every price tag.

**Speed — what 2.5 GHz honestly means** — A processor's speed, printed in GHz (gigahertz), counts how many billions of basic cycles the processor can attempt per second. Hertz means cycles per second; giga means one billion.

- *Why it matters*: Shop labels quote this number loudly, and beginners either ignore it or worship it. Knowing what it measures — and what it does not — makes you a calmer buyer than most.
- *Where you meet it*: Every computer, phone, and console specification sheet. Also every technology news article about faster chips.
- *How it works*: One GHz is one billion cycles per second. 2.5 GHz means two and a half billion. To feel the size: if a machine could keep count at one cycle per second, one billion seconds would take about 31.7 years — the calculation is in this chapter's worked examples. And a small honest note: modern processors do several things at once per cycle, so GHz is a fair measure of the rhythm, not a complete measure of the work. That is why a newer 2 GHz chip can honestly beat an older 3 GHz one.
- *Connects to*: Speed was Chapter 2's first reason people use computers. Now you can name its source: billions of fetch-decode-execute laps per second, each lap doing one very small thing.

![Figure 3.1 — The instruction cycle: fetch, decode, execute — then again, billions of times every second.](../../../scripts/assets/lit1_ch3_fig1_cycle.png)

*Figure 3.1 — The instruction cycle: fetch, decode, execute — then again, billions of times every second.*

> **How to read this figure** — ['Reading the picture: three boxes across the top — FETCH (pick up the next instruction), DECODE (work out what it asks for), EXECUTE (do that one small thing). The arrows run left to right through the three.', 'The orange arrow curving underneath is the important one: after execute, the cycle returns to fetch and never stops. The box at the bottom is the program itself — the list of instructions, in order, in memory — which the cycle walks along.', 'The line at the very bottom converts the picture into the shop-label number: a speed of one GHz means one billion of these laps per second. When you next see 2.5 GHz on a price tag, picture this loop running two and a half billion times between two of your heartbeats.']

### Exercise — Count the clerk's laps

A processor runs at 2.5 GHz and needs about 100 cycles to do the work of showing one letter on the screen after you press a key. On paper: (1) write what 2.5 GHz means in cycles per second; (2) work out how long 100 cycles take; (3) say what the processor does between your keypress and the letter appearing. Note: several steps here are deliberately rough — engineers call this an estimate, and saying so is part of the answer.

> **Hint** — Cycles per second is the speed; time for one cycle is 1 divided by that speed; time for 100 is 100 times more. For part (3), name the three steps of the cycle and repeat.

> **Worked solution** — ['2.5 GHz means 2.5 billion cycles per second — that is 2,500,000,000 laps of fetch-decode-execute every second.', 'One cycle takes 1 divided by 2,500,000,000 of a second. One hundred cycles take 100 divided by 2,500,000,000 of a second, which is 0.00000004 seconds — four hundred-millionths of a second.', "The honest description of those 100 cycles: roughly one hundred laps of the cycle — fetch the next instruction, decode it, execute it — covering the work of noticing the keypress, finding the letter's pattern, and lighting the screen dots.", 'Check yourself: your part (2) should be far too small to see — that is correct, and it is the point. The reason a keypress feels instant is that hundreds of complete laps fit inside a blink. Your answer should also say the word estimate, because real systems vary — honesty about roughness is an engineering habit, not a weakness.']

## Lesson 2 — Switches and the binary system: how a machine counts

Lesson 1 left a question hanging: what is a pattern of on-off switches such that it can mean add or mean the letter A? This lesson answers it. The idea is called binary, it is simpler than it sounds, and it is the single most important idea in this chapter.

**Terms of this lesson**

**The switch — on or off, nothing between** — Inside a computer, a switch is a tiny electrical device with exactly two states: current flowing (on) and current not flowing (off). Modern processors contain billions of them, each switching billions of times per second.

- *Why it matters*: Two states are not a limitation — they are the source of the machine's reliability. A switch that must be exactly on or exactly off is almost impossible to misread. Ten ambiguous states would invite errors; two honest states do not.
- *Where you meet it*: Every memory location, every instruction, every pixel of every screen — all of it, at the physical bottom, is switches holding 0s and 1s.
- *How it works*: By agreement, off is written as the digit 0 and on as the digit 1. That is all the digits there are. Each switch holds one digit, called a bit (short for binary digit). When you read that a photo is so many megabits, you are reading a count of these on-off positions.
- *Connects to*: This is the physical half of the story. The next idea — counting with two digits — is the scheme that turns billions of dumb switches into everything you see on screen.

**Binary — counting with only 0 and 1** — Binary is a way of writing any number using only the digits 0 and 1. Each position is worth twice the one to its right, just as in ordinary numbers each position is worth ten times the one to its right.

- *Why it matters*: People use ten digits because we have ten fingers. A switch has two states, so the machine's natural counting system has two digits. Binary is simply the counting system that matches the hardware.
- *Where you meet it*: File sizes, memory sizes, network speeds — the whole measuring system of computing sits on binary counting. (Chapter 4 turns the sizes into everyday shopping arithmetic.)
- *How it works*: Count aloud with one switch: 0, then 1 — then you are out of digits, so add a second position and start again: 10 (which means two), 11 (three), 100 (four). With two positions you get four patterns: 00, 01, 10, 11 — zero, one, two, three. To read a binary number, give each position its worth: in 101, the positions are worth 4, 2 and 1, so 101 means 4 plus 0 plus 1, which is five. The worked examples walk two of these conversions step by step, including 1011 = 8 + 0 + 2 + 1 = eleven.
- *Connects to*: Binary is why Lesson 1's instruction can be a pattern of switches: the pattern 1011 in the processor's circuits decodes as one specific order, because the circuits themselves read 1s and 0s.

**Patterns for everything — text, colour, and sound as numbers** — Anything that can be numbered can be stored in switches. Text is stored by numbering the letters; colour by numbering the shades; sound by numbering the air pressure, measured many times per second.

- *Why it matters*: This one trick — turn everything into numbers — is why one machine can write letters, edit photos, and play music. The machine never needs new kinds of parts for new kinds of media; it only needs enough switches and an agreed numbering scheme.
- *Where you meet it*: Every message you send, every photo you take, every song you stream — all of it numbers, all of it switch patterns, all of it 0s and 1s.
- *How it works*: Take letters: the world agrees that, for example, capital A is number 65, B is 66, C is 67, and so on — an agreed list called a character code. The word CAB becomes 67-65-66, and those numbers become switch patterns. A photo is a grid of dots, each dot a number for its colour. A song is a long, long list of numbers describing the shape of the sound wave, tick by tick. Big files are simply lists with more entries — which is why photos and songs are measured in millions of bytes while a short note is measured in thousands.
- *Connects to*: This idea completes Chapter 1's storage stage: the filing cabinet stores numbers, and the numbering schemes are what make the numbers meaningful again when they come back out.

**From bits to bytes — the words for counting switches** — One switch's digit is a bit. Eight switches together make a byte — one byte can hold 256 different patterns, which is enough for one letter with room to spare. Large collections get the names kilobyte (about a thousand bytes), megabyte (about a million), and gigabyte (about a billion).

- *Why it matters*: Nobody wants to say I need four billion switches for my photos. The words bit, byte, kilobyte, megabyte, gigabyte let us speak about billions of switches in one comfortable breath.
- *Where you meet it*: File sizes on every device; storage capacities on every box in every shop; data allowances on every phone plan.
- *How it works*: Eight switches give 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 patterns — that calculation is verified in this chapter's examples. One of those patterns means capital A, another means question mark, and so on. When a file says 2 KB, it means about two thousand bytes — about sixteen thousand switches, holding roughly a page of plain text.
- *Connects to*: Chapter 4 is built almost entirely on this idea — it turns KB, MB, and GB into practical shopping and storage arithmetic, so the words you meet here become tools there.

![Figure 3.2 — Two switches make four patterns. With only 0 and 1, the machine counts everything.](../../../scripts/assets/lit1_ch3_fig2_switches.png)

*Figure 3.2 — Two switches make four patterns. With only 0 and 1, the machine counts everything.*

> **How to read this figure** — ['Reading the picture: four boxes across, each showing a pair of switch positions and the digits they stand for. Left to right: off-off is 0 0 (count zero), off-on is 0 1 (one), on-off is 1 0 (two), on-on is 1 1 (three). Under each box, the words say which switch is on and which is off, and the count the pattern represents.', 'The middle lines do the small arithmetic: one switch gives 2 patterns, two give 2 x 2 = 4, ten give 1,024. The pattern count grows fast — that is how a few dozen switches become enough to name every letter and more.', 'Use the picture actively: cover the count words and read the four patterns aloud as zero, one, two, three. If you can do that, you have counted in binary — genuinely — and the rest of this lesson is only more of the same.']

### Exercise — Your first binary conversions

Convert these binary numbers to ordinary numbers, showing the position values you used: (1) 101; (2) 110; (3) 1011. Then convert the ordinary number 7 into binary, using positions worth 4, 2 and 1. Show every step on paper.

> **Hint** — Positions from the right are worth 1, 2, 4, 8. Write the worth under each digit, multiply, and add. For 7: try to build it out of 4, 2 and 1 — which do you need, and which can you skip?

> **Worked solution** — ['101: positions from the right are worth 1, 2, 4. So 101 = (1 x 4) + (0 x 2) + (1 x 1) = 4 + 0 + 1 = 5.', '110: = (1 x 4) + (1 x 2) + (0 x 1) = 4 + 2 + 0 = 6.', '1011: positions worth 8, 4, 2, 1 from the left: (1 x 8) + (0 x 4) + (1 x 2) + (1 x 1) = 8 + 0 + 2 + 1 = 11.', 'Building 7: you need a 4, a 2 and a 1, and no 8 — 4 + 2 + 1 = 7 — so every position is on: 111. Check by converting back: (1 x 4) + (1 x 2) + (1 x 1) = 7. The round trip agrees, so the answer is trusted.', 'Score yourself: if all four came out right with the position values written down, you have done today what first-week computer science students do. If any slipped, re-read Figure 3.2 and try again tomorrow — binary clicks on the second or third meeting, almost always.']

## Lesson 3 — From list to app: one program's journey

You now know the two halves of the secret: switches that hold 0s and 1s, and a processor that endlessly fetches, decodes, and executes lists of tiny instructions. This lesson joins the halves into one story — the journey of a program from a file asleep in storage to a living app on your screen.

**Terms of this lesson**

**A program is a list, stored like everything else** — A program on your device is a file in storage — a long, long list of instructions written as 0s and 1s, no different in kind from a photo file or a song file.

- *Why it matters*: Beginners often imagine programs as some special living kind of content. They are not. A program is stored data whose numbers happen to be instructions. This is why programs can be copied, updated, and deleted exactly like photos — and why a careless download can be dangerous: a file of instructions, run by mistake, is still instructions.
- *Where you meet it*: Every app you have ever installed: asleep in storage until tapped, copied to memory when run, and removed from the desk when closed (the cabinet copy remains — that is why the app is still installed tomorrow).
- *How it works*: When you tap an app's icon, the operating system (the manager, from Chapter 1) copies the program's list from storage into memory — the clerk's desk. Why copy it? Because memory, the desk, is fast: the processor fetches instructions from the desk at full speed, while walking to the filing cabinet for every instruction would slow everything to a crawl.
- *Connects to*: This is Chapter 1's memory-versus-storage distinction doing real work. It also explains the classic advice to close unused programs: each running program occupies desk space, and a crowded desk serves everyone slowly.

**The tap — starting the journey** — Tapping an app icon is an input event: the screen notices where your finger landed and tells the operating system, which starts the app.

- *Why it matters*: Nothing runs until something asks. The tap is the request that wakes the manager and sets the whole chain in motion.
- *Where you meet it*: Every app launch on every phone, tablet, and computer; double-clicking an icon on a desktop is the same event with a different finger movement.
- *How it works*: Step by step: the touchscreen senses the tap (input). The operating system checks which app owns that spot on the screen (the manager consulting its lists). It finds the program file in storage, copies the list into memory, and tells the processor where to begin. From that instant, the processor is in the cycle — fetch, decode, execute — walking the app's list.
- *Connects to*: Input, the first of Chapter 1's four stages, is where the journey starts. Notice how the stages reappear the moment we look closely: the tap is input; the copying and running is processing; the first screen is output.

**The first screen — millions of laps later** — The app's opening screen appears because the processor has, by now, executed the instructions that paint it: loading the app's colours, laying out its buttons, filling in its name.

- *Why it matters*: A screen is not announced; it is built, instruction by instruction. Seeing this makes the machine's speed tangible: a screen you would call instant is millions of completed laps of the cycle.
- *Where you meet it*: Every app opening, every video frame, every scroll of a page — each is a freshly built grid of coloured dots, built from a list of instructions.
- *How it works*: Each dot on the screen (a pixel) gets a number for its colour — Lesson 2's numbering scheme at work. The app's instructions set those numbers across the whole grid, then hand the finished frame to the operating system, which passes it to the screen hardware: output. For a smooth animation, the whole frame is rebuilt many times per second, which is why games with rich moving pictures need faster processors than a notes app ever will.
- *Connects to*: Output, stage three of the four, closes the visible half of the journey. The app meanwhile keeps its settings and your data in storage, stage four — the circle of Chapter 1 is now visible at full detail.

**Why the machine sometimes waits — the honest limits** — Even a machine doing billions of laps per second can be slow: when many programs crowd the desk, when the list must fetch things from the slow cabinet, or when the work is genuinely enormous.

- *Why it matters*: Beginners who know the machine is fast are confused when it stalls. The stall always has one of a few honest causes, and each can be named without any mystery.
- *Where you meet it*: The spinning symbol while a big file opens. The phone warming during a long game. The pause while twenty browser tabs argue over the desk.
- *How it works*: Cause one: a crowded desk — many running programs sharing memory and processor attention; the fix is closing what you do not need. Cause two: cabinet trips — loading a large photo or video from storage is limited by the drive, not the processor; the fix is patience or a faster drive. Cause three: genuinely big work — a video editing export or a huge search may be billions of billions of laps; the fix is waiting, or one day, writing smarter programs. Chapter 2's partnership applies even here: knowing which cause is acting is a judgement, and it is yours.
- *Connects to*: This is troubleshooting thinking, seeded early. The full skill arrives in later chapters, but its grammar — which stage, which resource, which cause — starts here.

### Exercise — Tell the whole story

On paper, tell the story of opening your messages app, from finger to first screen, in your own words. Use every one of these terms at least once: input, operating system, storage, memory, fetch, decode, execute, output, pixel. Ten to fifteen sentences. Then mark each term you used with a small tick.

> **Hint** — Follow the journey in order: the tap, the manager's decision, the copy from cabinet to desk, the cycle walking the list, the frame of pixels, and where your messages themselves were all along.

> **Worked solution** — ["A model story: My finger taps the icon, and the touchscreen reports it as input. The operating system — the manager — works out which app owns that icon and finds its file in storage. It copies the program's list of instructions into memory, the clerk's fast desk. The processor begins its endless routine: it fetches an instruction, decodes it, executes it, and repeats — billions of laps each second. Among the first instructions are ones that read my saved messages from storage and ones that build the opening screen: every pixel gets its colour number. The finished frame goes to the screen as output, and I see my list of conversations. The app keeps running from memory; my messages stay safe in storage; and the whole journey took less time than one blink.", "Check your ticks: nine terms, nine ticks. If any term is missing, your story skipped a stage — re-read the lesson's journey and patch the gap.", "The deeper check: your story should show all four of Chapter 1's stages (input, processing, output, storage) wearing their new, detailed clothes. If you can tell it fluently, you own this chapter."]

## Terminology

Every new word from this chapter, in one place, defined in easy English. As before, words already defined in Chapters 1-2 are not repeated; this table is only for the new ones.

| Term | Meaning |
| --- | --- |
| instruction | one tiny command in the processor's language, such as add these two numbers or copy this value |
| instruction cycle | the processor's endless routine: fetch the next instruction, decode it, execute it, then repeat |
| fetch | the step where the processor picks up the next instruction from memory |
| decode | the step where the processor works out which kind of instruction this is and what it refers to |
| execute | the step where the instruction is actually carried out |
| hertz (Hz) | cycles per second; gigahertz (GHz) means one billion cycles per second |
| gigahertz (GHz) | the speed unit on processor labels: billions of instruction-cycle attempts per second |
| switch | a tiny electrical part inside a computer with exactly two states: on or off |
| bit | one switch's digit — a single 0 or 1; short for binary digit |
| binary | the counting system that uses only the digits 0 and 1, matching the two states of a switch |
| byte | a group of eight bits, able to hold 256 different patterns — about one letter |
| pixel | one dot of the screen; screens are grids of pixels, each showing one colour |
| character code | the agreed numbering scheme that gives each letter a number (for example capital A is 65) |
| estimate | a deliberately rough calculation, useful for size and comparison; engineers say so out loud when using one |

## Worked examples

The worked examples below each move one step at a time, showing every calculation. The binary examples in particular are worth copying onto paper and repeating yourself — binary is a skill of the hand as much as of the eye.

### Worked example 1 — Converting binary 1011, step by step

The processor's circuits hold the pattern 1-0-1-1. What ordinary number is this, and how do we know?

1. Write the pattern with room underneath: 1 0 1 1, four positions.
2. Label each position with its worth, starting from the right: the first is worth 1, then 2, then 4, then 8. (Each position is worth twice its right-hand neighbour — that is the whole rule of binary.)
3. Multiply each digit by its worth: (1 x 8), (0 x 4), (1 x 2), (1 x 1). Write the four products: 8, 0, 2, 1.
4. Add the products: 8 + 0 + 2 + 1 = 11. The pattern 1011 means eleven.
5. Verify by counting up in binary from 8: 1000 is eight, 1001 is nine, 1010 is ten, 1011 is eleven. Two independent routes agree, so the conversion is trusted.

### Worked example 2 — How many patterns do eight switches make?

One byte is eight switches. Why is one byte enough for every letter, and where does the number 256 come from?

1. Start small and watch the pattern. One switch: 2 patterns (0, 1). Two switches: 2 x 2 = 4 patterns (00, 01, 10, 11). Three switches: 2 x 2 x 2 = 8 patterns.
2. See the rule: each added switch doubles the count, because the new switch can be off or on for every existing pattern.
3. Continue to eight: 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 patterns.
4. Compare with the need: even a generous alphabet with capitals, small letters, digits and punctuation totals far fewer than 256 marks. One byte holds any of them with room to spare — that is why text is measured in bytes and each letter takes exactly one.
5. Verify the size claim a second way: the character code from 0 to 255 fits in one byte because 255 is the largest number eight positions can hold (1+2+4+8+16+32+64+128 = 255). The two views agree.

### Worked example 3 — One billion seconds

A 1 GHz processor attempts one billion cycles per second. To feel what a billion is: how long would one billion seconds be, counting one per second?

1. Gather the facts: one minute is 60 seconds; one hour is 60 minutes, so 60 x 60 = 3,600 seconds; one day is 24 hours, so 24 x 3,600 = 86,400 seconds. Using the year of 365.25 days (the quarter day is why leap years exist), one year is 365.25 x 86,400 = 31,557,600 seconds.
2. Divide: one billion seconds is 1,000,000,000 divided by 31,557,600, which is about 31.7 years.
3. Say the conclusion in one sentence: a 1 GHz processor attempts in one second what a human counting one-per-second would need about 31.7 years to attempt.
4. Keep the honesty: this is an estimate (we rounded to 31.7), and it compares cycle attempts, not finished tasks — a real instruction usually needs several cycles. Even so, the picture stands: the machine's rhythm is not merely fast; it is a different order of existence.
5. Verify the rounding: 31.6881 rounds to 31.7 at one decimal place. The arithmetic is in the chapter's math check and was computed, not remembered.

## Visual learning

This chapter leans on two pictures, and both are worth more than a glance. The first — the instruction cycle — is the machine's heartbeat, and it returns in every later chapter where speed or programs appear. The second — two switches making four patterns — is the seed of all binary understanding; if you keep only one image from this chapter in your mind for years, keep that one.

- **Figure 3.1** (Lesson 1): The instruction cycle: FETCH (pick up the next instruction), DECODE (work out what it asks for), EXECUTE (do that one small thing) — then the orange arrow loops back, forever. The bottom box is the program: the list of instructions in memory that the cycle walks along.
- **Figure 3.2** (Lesson 2): Two switches, four patterns: 00, 01, 10, 11 — counting zero to three with only the digits 0 and 1. One switch gives 2 patterns; two give 2 x 2 = 4; ten give 1,024. Every photo, song, and word in the machine is a very long row of these two digits.

## Practical application

- Reading specification labels: 2.5 GHz now translates in your head to two and a half billion cycle attempts per second — a rhythm measure, not a complete worth measure. You can hear a sales pitch and calmly ask what the processor is fast at.
- Understanding file sizes: a photo of 2 MB is about two million bytes, roughly sixteen million switch patterns. Numbers like this stop being decoration and become a sense of scale.
- Choosing devices calmly: knowing that a crowded desk (memory) slows the machine more often than the processor's rhythm does, you will spend on memory and storage before chasing the last half-GHz.
- Explaining to others: the light-switch explanation of binary is one you can give at a kitchen table with two actual switches. Teaching it doubles your own grip on it — try it on someone this week.
- Seeing through magic: no app is a living thing. It is a list of small instructions asleep in storage until tapped. This demystifies software, and it is the beginning of healthy caution around downloaded files — a list of instructions does not need your permission to be a list of instructions.

## Common mistakes

| Mistake | Why it happens | The fix |
| --- | --- | --- |
| Thinking binary is a different kind of number. | Binary looks like a secret code, so learners treat it as an advanced topic separate from ordinary numbers. It is not separate: 101 in binary and 5 in ordinary digits are the same quantity written in two costumes — like 5 and V. | Always read binary through position values (1, 2, 4, 8 from the right). Do the conversions on paper until the costume-change feels ordinary. The worked examples give the exact method to copy. |
| Believing a faster GHz always means a faster computer. | The GHz number is the loudest on the label, so it gets treated as the whole story. But speed also depends on memory size, storage speed, and how cleverly the processor uses each cycle. | Read GHz as the machine's heartbeat rhythm — necessary, but not sufficient. Ask the partnership question: what will I actually do with it? A notes app cannot feel the difference between 2 and 3 GHz; a video editor can. |
| Imagining programs as alive, or as a special kind of content. | Apps respond so smoothly that beginners picture something living inside the machine. But a program is a stored file — a long list of small instructions — and being stored is exactly what makes it copyable, deletable, and, in the wrong hands, dangerous. | Say it plainly a few times: a program is a file of instructions, asleep until run. Then the safety rules of Chapter 2 (careful clicking) click into place: an unknown attachment is a list of instructions asking to be run. |
| Confusing memory (the desk) with storage (the cabinet) when explaining slowness. | Both are measured in GB, so their names blur. Then every slowdown gets blamed on the wrong part, and money gets spent fixing what is not broken. | Use the clerk picture strictly: crowding on the desk is a memory problem (close programs); slow walks to the cabinet are a storage problem (big files loading). Name the cause before acting — that habit is worth more than any upgrade. |
| Treating estimates as exact answers. | Beginners meet numbers like about 100 cycles per keypress and repeat them as exact facts, then feel betrayed when reality differs. Estimates are tools, not promises. | Keep the word about attached to every rough number you quote, and say why it is rough. Engineers build bridges of decisions on labelled estimates; they fail only when the label falls off. |

## Guided practice

### Activity 1 — The binary practice table (10 minutes)

Copy the table below onto paper and complete the missing cells for the four patterns. The first row is finished as your pattern. Then, underneath, convert the ordinary number 9 to binary using the same position values.

### Activity 2 — The kitchen-table binary lesson (5 minutes)

Take two physical light switches (or two coins: heads is 1, tails is 0). Set all four patterns in turn and say the count aloud: zero, one, two, three. Then add the honest sentence: this is how the machine counts everything. Doing it with your hands settles the idea more firmly than reading it ten times.

### Activity 3 — The launch observation (10 minutes)

Open any app on your phone and watch its opening moments with this chapter's eyes. Notice: the tap (input), the brief wait (the manager copying the list from cabinet to desk, and the cycle beginning its laps), the first screen (a freshly built grid of pixels). Write two sentences about what you saw, using at least two chapter terms. You have just done a first, gentle reading of a real system.

## Exercises

Try every exercise before looking at any answer. The nine questions below span all three lessons, and the binary ones want your working shown on paper, not in your head. Answers are collected in the Answer Key section at the very end of this chapter, kept separate so your eyes cannot arrive there by accident.

**B1.** B1. Name the three steps of the instruction cycle, in order.

> **Hint** — Figure 3.1's three boxes: pick up, work out, do.

**B2.** B2. What does one bit hold, and what is a byte?

> **Hint** — One switch's digit; eight of them together.

**B3.** B3. What does 2.5 GHz mean in plain words?

> **Hint** — Giga means billion; hertz means cycles per second. Say it as a sentence about laps.

**I1.** I1. Convert binary 110 to an ordinary number, showing the position values.

> **Hint** — From the right, positions are worth 1, 2, 4. Multiply each digit by its worth and add.

**I2.** I2. Why is a program copied from storage into memory before it runs, rather than being executed straight from storage?

> **Hint** — Think about the desk and the cabinet: which one is the clerk sitting at? What would constant walks to the cabinet cost?

**I3.** I3. A friend says: my phone has 128 GB, so it must be really fast. Using this chapter and Chapter 1, explain the two different things GB and GHz measure.

> **Hint** — One counts switch patterns kept (the cabinet); the other counts laps per second (the rhythm). Speed needs both, plus the desk.

**C1.** C1. Using the fact that each added switch doubles the pattern count, work out how many patterns twelve switches can hold. Show your doubling steps, then name something from your own device that might need at least that many.

> **Hint** — Start from eight switches = 256 (worked example 2) and double four more times. For the second half: think about colour shades on a screen.

**C2.** C2. An old processor runs at 1 GHz; a new one at 4 GHz. A task takes the old one 8 seconds. If everything else were equal (it never quite is), how long would the new one take — and why must the honest answer carry the words estimate and everything else equal?

> **Hint** — Four times the laps per second suggests one quarter of the time. Then recall what else besides rhythm decides real speed.

**C3.** C3. Explain to a ten-year-old, in five sentences or fewer, why a photo on a phone is really just switches. Use the words number, pattern, and pixel.

> **Hint** — Follow the chapter's chain: the photo is a grid of dots; each dot is a colour number; each number is a pattern of on-off switches.

## Revision

- The processor's whole life is the instruction cycle: fetch the next instruction, decode it, execute it — then again. Billions of laps per second; no lap is ever skipped.
- A speed of 2.5 GHz means about two and a half billion cycles per second. One billion seconds, counted one per second, is about 31.7 years.
- Inside the machine everything rests on switches with exactly two states, on and off — written as the digits 1 and 0. One switch is one bit; eight bits make one byte.
- Binary counts with only 0 and 1, each position worth twice the one to its right: 101 = 4 + 0 + 1 = 5. Two switches give four patterns; eight give 256.
- Anything can be stored as numbers: letters by agreed codes, colours as per-pixel numbers, sound as a long list of measurements. The machine needs no new parts for new media — only switches and schemes.
- A program is a stored file — a long list of tiny instructions. Tapping the icon makes the manager copy the list from storage into memory, and the cycle walks it: the first screen is millions of laps later.
- Slowness has honest causes: a crowded desk (memory), slow cabinet trips (storage), or genuinely enormous work. Naming the cause is the human half of the fix.
- Before moving on, test yourself without notes: recite the cycle, convert 1011, and tell the tap-to-screen story. If any of the three stumbles, re-read that lesson tonight — Chapter 4 builds directly on bits and bytes.

## Engineering connection

Programming: when you write code in a later school, it will be translated into exactly these lists of tiny instructions. Understanding the cycle is why programmers care about doing less work per task — one clever trick that saves a million laps saves a million laps a second.

Data work: every dataset you will ever open is, physically, switch patterns. The words bit, byte, and binary are not decoration in data jobs; they are the units of the trade, and Chapter 4 turns them into shopping arithmetic.

Artificial intelligence: an AI model is a very long list of numbers — switch patterns — shaped by training. The mystery of what a computer is dissolves here: it does not understand; it executes enormous lists with astonishing speed. That clarity is the beginning of using AI wisely.

FDE work (Forward Deployed Engineering): when our engineers size a solution for a customer, they estimate laps — how much processing, how many bytes, how fast the cabinet must be. The estimate discipline of this chapter (labelled roughness, two-way checks) is exactly the discipline of a deployment plan.

Your next step in this course: Chapter 4 takes the bit and the byte and follows them through the four stages — input, processing, output, and storage — at full size, from keyboard to drive. Everything in this chapter was the how; Chapter 4 is the how much.

## Answer key

*Attempt every exercise before reading the answers — the attempt is the learning.*

**B1.** Fetch, decode, execute. Fetch — pick up the next instruction from memory. Decode — work out which kind of instruction it is and what it refers to. Execute — carry it out. Then the cycle returns to fetch, billions of times per second, for as long as the machine is on.

**B2.** One bit holds one switch's digit — a single 0 or 1 (bit is short for binary digit). A byte is a group of eight bits. Eight switches make 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 patterns, which is enough to give every letter, digit, and punctuation mark its own pattern with room to spare.

**B3.** 2.5 GHz means the processor attempts about two and a half billion instruction cycles per second. (Giga = billion; hertz = cycles per second.) In the chapter's picture: two and a half billion laps of fetch-decode-execute between two of your heartbeats. And the honest footnote: GHz measures the rhythm, not the whole story of speed — memory and storage also decide how fast real work gets done.

**I1.** Positions from the right are worth 1, 2, and 4. So 110 = (1 x 4) + (1 x 2) + (0 x 1) = 4 + 2 + 0 = 6. Check by counting up in binary: 100 is four, 101 is five, 110 is six. Two routes agree, so the answer is trusted.

**I2.** Because memory (the desk) is fast and storage (the cabinet) is slow. The processor fetches instructions at full speed from the desk beside it; executing straight from the cabinet would mean a slow walk for every single instruction — billions of walks per second — crippling the machine. So the manager copies the program's list from storage to memory at launch. That is also why the app is still installed after you close it (the cabinet copy remains) while closing frees the desk (the memory copy is cleared).

**I3.** GB and GHz measure two different things: 128 GB counts storage capacity — how many billions of bytes (eight-switch patterns) the cabinet can hold. GHz counts processor rhythm — how many billions of instruction-cycle laps per second the clerk attempts. A phone with a huge cabinet but a slow rhythm stores many photos slowly; a fast rhythm with a tiny cabinet races through one small task at a time. Real speed also needs the desk (memory) and the roads between parts — which is why the chapter says GHz is the heartbeat, not the whole health report.

**C1.** Doubling from eight switches: 8 switches = 256 patterns; 9 = 512; 10 = 1,024; 11 = 2,048; 12 = 4,096 patterns. Something that needs at least that many patterns: a colour display. Twelve switches (12 bits) distinguish 4,096 shades — and a camera photo often records far more shades per colour than that. Any photo or video colour depth is a live example of doubling switches until the shades run out. The method matters more than the memory: each new switch doubles the patterns, so N switches hold 2 to the power N — a rule you will meet again whenever computing meets counting.

**C2.** Four times the laps per second suggests one quarter of the time: 8 seconds divided by 4 = about 2 seconds. The honest qualifications: it is an estimate, and it holds only if everything else is equal — which it never quite is. The new chip may do more per cycle (making it even faster than the estimate), or the task may be limited by memory, storage, or waiting for the network (making the speedup smaller). Real speed is a partnership of parts, not one number. The professional habit shown here: make the estimate, label it as one, then name the conditions it depends on. That sentence pattern is used daily in engineering work.

**C3.** A model five-sentence explanation: A photo is made of tiny dots called pixels. Each pixel has a number that says what colour it is. A number can be written as a pattern of switches — 1 means on, 0 means off. So each pixel is really a row of on-off switches, and the whole photo is a very long list of them. When the phone shows the picture, it is reading those switch patterns and lighting dots on the screen. Why this works: every link in the chain was taught in this chapter — pixel (Lesson 3), numbering colours (Lesson 2), switches (Lesson 2), patterns (the figure). If your explanation used all three required words and your listener nodded, it counts.
