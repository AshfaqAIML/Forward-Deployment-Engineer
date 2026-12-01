// Course 1 (lit1) — Chapter 1 textbook content, part D: the Answer Key.
// Deliberately a separate data file AND a separate section at the end of the
// document, per PROMPT 4 ("Keep answers separate").

module.exports = {

  answers: [
    {
      ref: "B1",
      answer: [
        "Input, processing, output, storage.",
        "In Figure 1.1 they run left to right along the top, with storage below: information goes in, the processor works on it, the result comes out, and storage remembers what must survive. If you wrote them in a circle rather than a line, that is also correct — storage feeds back in as new input whenever you open a saved file.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "Hardware. A mouse is a physical object you hold in your hand — and the one-question test (can you touch it?) answers it immediately.",
        "Its job is input: it turns your hand movements into signals the computer can use, so if you want to be precise, it is a hardware input device.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "Output is information that comes out of the computer back to the world — the machine answering you.",
        "Any honest example from your own day counts: a letter appearing as you type, a photo on the screen, a song from the speakers, the total on a till display, a printed page, a phone vibrating. If your example involves the machine showing, sounding, printing, or moving something, it is output.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "Most likely the work was on the desk and never reached the cabinet. Memory (the desk, RAM) is temporary: it is cleared when the program closes or the power goes off. Storage (the drive, the filing cabinet) is permanent: whatever is saved there survives.",
        "So the sentence your friend needs is: the homework lived in memory, and memory is wiped. If it was never saved, it is not forgotten — it was never kept. The fix is the habit from Lesson 1's stage four: save early, save again, and let autosave work (the practical module makes this a reflex).",
        "A second possibility worth naming: the file was saved but is now lost in a messy folder — that is a storage problem of a different kind, and it is exactly what the practical module's lessons on files and folders exist to solve.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "Input: the program dial you turn, the buttons you press, and the door switch that tells the machine it is closed.",
        "Processing: the hidden computer follows the chosen wash program step by step — fill, heat, tumble, drain, spin — with timing decisions made along the way.",
        "Output: the drum turning, the water flowing in and out, the beeps at the end, the display of remaining time.",
        "Stored: the wash program itself (that is why the machine still knows the wool cycle tomorrow) and, in many machines, the clock and your last-chosen settings.",
        "Notice what makes it an embedded computer: it runs the same four stages, but the program is fixed by the maker. You choose a program; you cannot install a new one — that is the difference from a phone.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "Because applications cannot each know every machine. There are thousands of printers, keyboards, drives, and screens in the world, and new ones appear constantly. If every app had to contain that knowledge, every app would be enormous and instantly out of date.",
        "The operating system solves it the way a hotel manager solves guests: one expert who knows the building, and guests who simply ask. The OS knows the machine's parts; applications ask it for everything — screen space, files, printing, sound, time on the processor.",
        "It also keeps the peace: when two apps want the speakers at once, the OS decides, so the apps never have to fight. Remove the manager and every program would have to be its own manager — bigger, slower, and fighting with its neighbours.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "Two possible kinds: a hardware problem (the screen itself, its cable, or the power to it is broken) or a software problem (something told the screen to stay dark — the machine may be running fine behind a dark glass).",
        "Questions that separate them: Do the usual start-up sounds happen? Do the keyboard lights or the fan come on? Does shining a light on the screen show a faint picture (a classic sign the machine works but the screen's backlight does not)? Does an external screen show everything normally?",
        "If sounds, lights, or an external screen show the machine is alive, the dark screen is most likely hardware (one output device failing). If the machine is silent and completely dead, the problem may be hardware elsewhere — or the system never finished booting, which is software (the manager failing at its morning routine, Lesson 3).",
        "What matters is not guessing right — it is that you can now name the two possibilities and ask one separating question. That is exactly how professionals begin.",
      ],
    },
    {
      ref: "C2",
      answer: [
        "Somewhere in the system there is an instruction that says: when this pattern of letters appears, replace it with that word. Your name matched the pattern, so the machine replaced it. The computer did not misunderstand you — it obeyed, exactly and instantly, an instruction that was wrong for your case.",
        "Blaming the computer's understanding is wrong because there is no understanding to blame. The machine is literal: it cannot know the word was a name, because nowhere in the instruction does it say check whether this is a person's name. Fast and literal: the two properties from Lesson 1, seen in the wild.",
        "The professional response follows directly: the fault is in the instructions, so the fix is in the instructions too. In real systems that means editing the dictionary or adding an exception — changing the recipe, not asking the cook to think. That is what a software fix is.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "Two things they share: both run the four stages (input, processing, output, storage — the phone through touchscreen and apps, the washing machine through dials and drums), and both are literal instruction-followers (neither guesses what you meant; both do exactly what their program says).",
        "One clear difference: their software. A phone's software is chosen and changed by its user — you install, update, and remove apps. A washing machine's software is fixed by its maker — the programs are built in, and you can only pick among them. (Other honest differences: the phone is general-purpose, the machine single-purpose; the phone has a screen for flexible output, the machine's outputs are its drum, valve, and buzzer.)",
        "The deepest sentence you can write here: both are computers; the phone is a computer you can teach new tricks, the washing machine is a computer with one trick, taught forever. That is the hardware-software partnership of Lesson 2, seen from the software side.",
      ],
    },
  ],
};
