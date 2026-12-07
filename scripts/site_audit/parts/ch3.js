/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 3 ---------------- */

lesson({
  id: "li-7", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "How Does a Computer Work?", minutes: 30,
  title: "The instruction cycle: the processor's routine",
  objectives: ["Name the part that executes instructions", "Describe the three steps of the instruction cycle", "Explain what a processor's speed figure honestly means"],
  blocks: [
    { t: "p", x: `Inside every computer, on a small chip smaller than a biscuit, works the part that actually follows instructions: the processor, also called the CPU — the central processing unit. This is the machine's worker. Everything you have seen so far — typing, totalling, printing — ends up here, because only the processor executes instructions. Nothing else in the case does.` },
    { t: "p", x: `The processor's whole life is one tiny routine, repeated without end. Read the next instruction — figure out what it means — do it — and fetch the next one. In plain words: fetch, decode, execute. Think of a cook who can only follow one step at a time: 'stir twice', 'take a bowl', 'add 200 grams'. Give that cook a billion steps a second and the result looks like intelligence — but the cook is still doing one small step at a time. The smartness, if any, lives in the recipe (the program), not the cook.` },
    { t: "table", caption: "The processor's routine, one turn of the wheel", headers: ["Step", "Plain meaning", "Bakery version"], rows: [
      ["Fetch", "Read the next instruction from memory", "The cook reads the next line of the recipe"],
      ["Decode", "Work out what the instruction means", "Decides: this is a 'multiply', these are the numbers"],
      ["Execute", "Actually do it — add, compare, move, store", "Performs the multiply and keeps the result"],
      ["Then", "Fetch the next instruction — and on it goes", "Reads the next line; the routine never tires"] ] },
    { t: "p", x: `How fast is this wheel turning? A modern processor runs billions of cycles every second. You will see the figure on the box — a speed measured in gigahertz (GHz), where giga means billion and hertz means cycles per second. A 3 GHz processor attempts roughly three billion cycles each second. Now the honest part: the number is real, but it is not the whole story of 'fast' — how many instructions finish per cycle, how quickly data arrives from memory, and how well the software is written all matter. This course teaches you what the number honestly means; the full speed story waits for the hardware module.` },
    { t: "callout", style: "info", x: "Why does a beginner need the routine at all? Because it explains three mysteries you will meet for years: why computers do exactly what programs say (the cook cannot improvise), why a frozen program is stuck (it is waiting on an instruction that never completes), and why 'more GHz' alone never buys a proportionally faster office." },
  ],
  quiz: [
    { q: "Which part of the computer executes instructions?", options: ["The screen", "The processor (CPU)", "The keyboard", "The battery"], answer: 1,
      why: "Only the processor executes instructions; everything else feeds it data or shows its results." },
    { q: "The three steps of the processor's routine are…", options: ["Type, save, print", "Fetch, decode, execute", "Open, close, restart", "Input, output, storage"], answer: 1,
      why: "Fetch the next instruction, decode what it means, execute it — then repeat, billions of times a second." },
    { q: "What does 3 GHz honestly tell you?", options: ["The computer is three times faster than a 1 GHz one", "The processor attempts roughly three billion cycles per second — one part of the speed story", "It has three processors inside", "It uses three gigabytes of memory"], answer: 1,
      why: "GHz counts cycles, not overall speed: memory, design and software quality all change the experienced speed. The full story comes in the hardware module." },
    { q: "Why does a program freeze rather than improvise?", options: ["The processor gets bored", "The cook cannot improvise — it can only wait for an instruction that never completes", "The screen refuses to draw", "Freezing is random"], answer: 1,
      why: "The processor follows one step at a time; it cannot skip a stuck instruction or invent a way around it. The OS eventually closes the stuck program." },
  ],
});

lesson({
  id: "li-8", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "How Does a Computer Work?", minutes: 30,
  title: "Switches and the binary system: how a machine counts",
  objectives: ["Explain why electricity suits on and off states", "Count from 0 to 8 in binary", "Say why text and pictures also become numbers"],
  blocks: [
    { t: "p", x: `How does a pile of electricity do arithmetic? The trick is humility. Electricity is terrible at reading handwriting and wonderful at two states: current flowing, or not flowing. So engineers built the processor's smallest parts as microscopic switches — on or off, nothing in between. On is written 1, off is written 0. Each such 1-or-0 is called a bit. That one small decision — to use only two rock-solid states — is the entire foundation of digital machines.` },
    { t: "p", x: `Count with those switches and a second idea appears. With one bit you can say 0 or 1. With two bits you can say 00, 01, 10, 11 — that is 0, 1, 2, 3. Add a third bit and the pattern continues. This way of writing every number using only 0s and 1s is the binary system — counting to base two, the way we usually count is base ten. The wheel below is not decoration: it is how the machine writes every number you have ever typed.` },
    { t: "table", caption: "Counting to eight, the machine's way", headers: ["Decimal (ours)", "Binary (the machine's)", "How to read it"], rows: [
      ["0", "0", "All switches off"],
      ["1", "1", "One switch on"],
      ["2", "10", "Two-bit count: 1 two, 0 ones"],
      ["3", "11", "1 two and 1 one"],
      ["4", "100", "1 four, 0 twos, 0 ones"],
      ["5", "101", "1 four and 1 one"],
      ["8", "1000", "1 eight — the column pattern repeats"] ] },
    { t: "p", x: `If numbers become 1s and 0s, what about the rest? Agreements do it. Long ago, makers agreed that the letter A is number 65, B is 66, and so on — so even text is stored as switch patterns. A photograph is a grid of tiny dots, each dot a number for its colour. A song is numbers for the pressure of sound wave after wave. Everything the machine keeps is, underneath, bits: and eight bits make one byte — one character of text, roughly.` },
    { t: "callout", style: "info", x: "Eight switches give 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 different patterns — which is why 'a byte can hold 256 values' and why old systems struggled beyond 256 characters. You will use these size words in the very next lesson: byte, then kilobyte, megabyte, gigabyte, terabyte." },
    { t: "exercise", prompt: "Predict first, then check. What is 1011 in binary worth in our decimal counting — and what is decimal 6 in binary? Write your prediction for both before revealing the solution.",
      hint: "Read 1011 right to left: one 1, one 2, zero 4s, one 8. For 6: which of 4 and 2 add up to it?",
      solution: "1011 = one 8 + zero 4s + one 2 + one 1 = 11. And 6 in binary is 110 (one 4 + one 2 + zero 1s). If you predicted both, you can already read the machine's numbers." },
  ],
  quiz: [
    { q: "Why do computers use only two states, on and off?", options: ["It saves electricity", "Electricity is extremely reliable at two states — flowing or not — so switches never sit in between", "Three states are illegal", "It makes screens brighter"], answer: 1,
      why: "Reliability is the reason: two rock-solid states beat ten shaky ones. On is written 1, off is written 0 — a bit." },
    { q: "What is binary 101 in decimal?", options: ["3", "5", "101", "6"], answer: 1,
      why: "Right to left: one 1, zero 2s, one 4 — so 4 + 1 = 5." },
    { q: "How does the machine store the letter A?", options: ["As a tiny drawn picture", "As the agreed number 65, written in bits", "As a sound", "It cannot store letters"], answer: 1,
      why: "Agreed codes turn letters into numbers, numbers into bits, bits into switch patterns. Everything stored is bits underneath." },
    { q: "Eight bits (one byte) can hold how many different patterns?", options: ["8", "16", "256", "1,024"], answer: 2,
      why: "Two choices, eight positions: 2 x 2 x 2 x 2 x 2 x 2 x 2 x 2 = 256 — the origin of the famous 256 limit." },
  ],
});

lesson({
  id: "li-9", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "How Does a Computer Work?", minutes: 30,
  title: "From list to app: one program's journey",
  objectives: ["Describe what a program physically is", "Trace an app from icon-tap to running instructions", "Explain what 'loading' is and why apps open slowly"],
  blocks: [
    { t: "p", x: `You know a program is a list of instructions. Here is the physical truth: that list is saved as a file on the machine's storage — the same kind of long-term keeping that holds photos. An app on the home screen is only a shortcut to such a file. Nothing runs from storage; the instructions must be brought to the working bench first. This lesson follows that journey, because once you can see it, half of everyday computer behaviour stops being mysterious.` },
    { t: "p", x: `The journey, step by step. You tap the till app's icon. The operating system finds the program's file in storage, copies its instructions into the machine's working memory (called RAM — the desk the processor works from), and hands the first instruction to the processor. From that moment the fetch-decode-execute wheel from the last lesson is turning: line after line, billions a second, the processor works down the list — draw this button, remember that number, add this column — and the app comes alive on screen.` },
    { t: "table", caption: "One real moment, traced through the machine", headers: ["What happens", "Where"], rows: [
      ["Kofi types 6 x 4.50 and presses Enter", "Keyboard sends the characters in — input"],
      ["The keystrokes become numbers in working memory", "RAM — numbers, as bits, on the bench"],
      ["The processor multiplies 6 by 4.50", "The CPU executes the multiply instruction"],
      ["The result, 27, is placed in working memory", "RAM again — the answer held as bits"],
      ["The screen shows 27 on the receipt line", "Output — dots of light driven by numbers"] ] },
    { t: "callout", style: "info", x: "Now 'loading' has an honest meaning. When an app is slow to open, it is not thinking — it is being copied: instructions fetched from storage into working memory, then set running. A bigger program means more copying. And when the machine runs out of working memory, the OS must juggle, and everything feels slower. You will meet both facts again, with names, in the hardware module." },
    { t: "p", x: `Look how far you have come in three lessons. The processor runs its wheel; the wheel turns on bits of on-and-off electricity; and every app you have ever tapped is a stored list, copied to the bench and executed line by line. Nothing in that chain is magic, and none of it is hidden from you any more. The next chapter gives the journey's four stops their proper names — input, processing, output and storage — and walks each one in the bakery's own rooms.` },
  ],
  quiz: [
    { q: "What is an app icon, physically?", options: ["A running program", "A shortcut to a file of instructions in storage", "A picture drawn by the screen", "An internet connection"], answer: 1,
      why: "A program is a stored file of instructions; the icon points to it. Nothing runs until the OS copies it to working memory." },
    { q: "Put the journey in order: storage, RAM, icon-tap, processor executes.", options: ["Icon-tap, processor, RAM, storage", "Icon-tap, storage, RAM, processor executes", "Storage, icon-tap, processor, RAM", "RAM, icon-tap, storage, processor"], answer: 1,
      why: "Tap; the OS finds the file in storage, copies instructions into RAM, and the processor executes them line by line." },
    { q: "What is 'loading', honestly?", options: ["The app warming up", "Copying instructions from storage into working memory, then starting them", "The internet connecting", "The screen refreshing"], answer: 1,
      why: "Slow opens are big copies. When working memory is short, the OS juggles — and everything slows." },
    { q: "In the traced moment, where does the answer 27 live the instant after multiplying?", options: ["On the screen", "In working memory (RAM), as bits, before being displayed", "In storage, as a printed receipt", "In the keyboard"], answer: 1,
      why: "The processor's result lands in RAM first; the screen only shows it afterwards — output follows processing." },
  ],
});
