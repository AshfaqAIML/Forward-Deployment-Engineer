/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 4 ---------------- */

lesson({
  id: "li-10", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Input, Processing, Output and Storage", minutes: 30,
  title: "Input and processing: the front of the house",
  objectives: ["Define input and name five input devices", "Say where processing happens", "Explain why input quality decides everything downstream"],
  blocks: [
    { t: "p", x: `Restaurants have a front of the house — everything the customer touches: the door, the counter, the menu, the order pad. Nothing is cooked out front; its whole job is to take the order correctly and pass it back. Computers are built the same way, and this chapter walks you through their rooms one by one. The front of the house is called input: every device that takes information from the world and hands it to the machine.` },
    { t: "p", x: `Look around the bakery and count them. The keyboard takes typing. The mouse and the trackpad take pointing and tapping. The tablet's touchscreen takes touches directly — keyboard, mouse and display fused into one glass surface. The microphone takes voice; the camera takes pictures; the card reader takes payments; the scanner turns paper into machine-readable data. Different doors, same duty: information in.` },
    { t: "table", caption: "The front of the house: input devices at work", headers: ["Device", "What it takes in", "Where it appears"], rows: [
      ["Keyboard", "Typed characters", "Laptop, till terminal"],
      ["Mouse / trackpad", "Pointing, clicks, drags", "Desktop, laptop"],
      ["Touchscreen", "Taps and swipes", "Phone, tablet, card terminal"],
      ["Camera", "Light — pictures of the world", "Phone, tablet, laptop lid"],
      ["Scanner / card reader", "Paper documents; card payments", "Office, bakery counter"] ] },
    { t: "p", x: `Through the door, the kitchen: processing. This is not a single room but the pair you met two lessons ago — the processor executing instructions, with its working memory (RAM) as the bench beside it. The order that came in the front — 6 cakes at 4.50 — goes to the kitchen, where the fetch-decode-execute wheel multiplies, compares and decides. The front of the house never computes; the kitchen never takes orders directly. Every computer, from the bakery tablet to a bank's machine, keeps that separation.` },
    { t: "callout", style: "warn", x: "Input is where quality is decided. The kitchen cannot question a bad order — remember, it follows instructions exactly. Type the wrong price and every receipt inherits the error; scan a document crooked and the machine keeps the crookedness. The phrase professionals use is 'garbage in, garbage out' — and its cure is care at the door." },
  ],
  quiz: [
    { q: "What is the defining duty of an input device?", options: ["Computing an answer", "Taking information from the world and handing it to the machine", "Keeping files safe overnight", "Showing results to people"], answer: 1,
      why: "Input is the front of the house: every device that passes information in — typing, taps, voice, light, cards." },
    { q: "Where does processing happen?", options: ["In the keyboard", "In the processor, working on its RAM bench", "In the screen", "In the storage drive"], answer: 1,
      why: "The kitchen is the pair from earlier lessons: the processor executes instructions with RAM as its working bench." },
    { q: "Which device takes in card payments?", options: ["The camera", "The card reader — input by machine, not by typing", "The printer", "The speakers"], answer: 1,
      why: "Machines feed machines too: the reader is an input door for payment information." },
    { q: "'Garbage in, garbage out' warns you to be careful at which stage?", options: ["Storage", "Output", "Input — the kitchen cannot question a bad order", "Nowhere in particular"], answer: 2,
      why: "Processing follows instructions exactly, so an error at the door is inherited by everything downstream. Care at the door is the cheapest cure." },
  ],
});

lesson({
  id: "li-11", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Input, Processing, Output and Storage", minutes: 30,
  title: "Output and storage: the back of the house, and its arithmetic",
  objectives: ["Name the main output devices", "Distinguish working memory from storage", "Use the size words — byte to terabyte — with honest examples"],
  blocks: [
    { t: "p", x: `The kitchen has done its work; now the food must reach the table. Output is every device that hands the machine's results back to the world: the screen drawing this very text, the printer turning receipts into paper, the speakers turning numbers back into sound, the card terminal confirming a payment with one firm beep. If input was the door in, output is the door out — and just as the front of the house never cooks, the back of the house never takes the order.` },
    { t: "p", x: `There is a second duty hidden behind the kitchen, quieter than output: storage — the long-term keeping of information that survives the power going off. Here is the distinction beginners most often blur. Working memory (RAM) is the desk: fast, always beside the processor, wiped clean whenever the power drops. Storage — the drive inside the machine — is the cabinet: slower to reach, but it keeps your photos, files and programs overnight, for years. Work happens on the desk; keeping happens in the cabinet. The hardware module measures both honestly.` },
    { t: "table", caption: "The size words, from one character to a life's archive", headers: ["Unit", "Size", "Honest example"], rows: [
      ["Byte", "8 bits — one character", "The letter A"],
      ["Kilobyte (KB)", "about a thousand bytes", "Half a page of plain text"],
      ["Megabyte (MB)", "about a thousand KB", "One photo from a phone; one song"],
      ["Gigabyte (GB)", "about a thousand MB", "A film; two hundred photos"],
      ["Terabyte (TB)", "about a thousand GB", "A family's photos and documents for years"] ] },
    { t: "callout", style: "info", x: "The arithmetic of the table: each step multiplies by about 1,024 — close enough to a thousand that honest people round it. Why 1,024? Because it is 2 to the power 10 — the machine's binary counting, from last lesson, setting the size of its own shelves." },
    { t: "exercise", prompt: "Estimate before you check: a phone offers 64 GB of storage. Roughly how many photos (at 4 MB each) fit — and would a 500-page book of text (say 1 MB) even dent it? State your estimate as a round number first.",
      hint: "A gigabyte is about a thousand megabytes. So how many 4 MB photos make 64,000 MB?",
      solution: "About 16,000 photos (64,000 MB divided by 4 MB). The book's 1 MB is a rounding error — text is astonishingly cheap next to pictures. Estimating in round numbers is a professional habit; exactness can wait." },
  ],
  quiz: [
    { q: "Which is an output device?", options: ["The keyboard", "The printer", "The touchscreen keyboard", "The card reader"], answer: 1,
      why: "The printer hands results back to the world; keyboards and readers are doors in." },
    { q: "What is the honest difference between RAM and storage?", options: ["RAM is bigger", "RAM is the fast desk that wipes when power drops; storage is the cabinet that keeps files for years", "Storage is faster", "There is no difference"], answer: 1,
      why: "Work happens on the desk; keeping happens in the cabinet. Power off: the desk clears, the cabinet stays." },
    { q: "Which list is correctly ordered from smallest to largest?", options: ["KB, MB, GB, TB", "TB, GB, MB, KB", "MB, KB, TB, GB", "GB, TB, KB, MB"], answer: 0,
      why: "Each step is about a thousand times the last: byte, KB, MB, GB, TB." },
    { q: "Roughly how big is one photo from a modern phone?", options: ["A few bytes", "A few kilobytes", "A few megabytes", "A few gigabytes"], answer: 2,
      why: "Around 3-5 MB — which is why 16,000 of them fit on a 64 GB phone but a book of text barely registers." },
  ],
});

lesson({
  id: "li-12", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Input, Processing, Output and Storage", minutes: 30,
  title: "The four stages as one journey, and its limits",
  objectives: ["Trace one real task through all four stages", "State two limits of machines the journey exposes", "Place the human check correctly in the journey"],
  blocks: [
    { t: "p", x: `Four chapters' worth of ideas now fit in one sentence: information comes in, is changed, is handed back, and is kept. Input, processing, output, storage — the four stages of every computer task, ever. To see them as one journey, follow Zoe's Saturday photo at the market stall: the tablet camera takes the photo of the cake display (input). The editing app brightens it (processing). The screen shows the brightened result (output). Zoe taps save, and the photo goes to the cabinet — and, unseen, to the cloud's cabinets too (storage). One journey, four stops, a second of time.` },
    { t: "table", caption: "The four stops of Zoe's photo", headers: ["Stop", "What happened", "What carried it"], rows: [
      ["Input", "Light through the lens became numbers", "The camera"],
      ["Processing", "Numbers were adjusted — brightness up", "Processor with RAM bench"],
      ["Output", "The brightened image appeared on screen", "The display"],
      ["Storage", "The photo was kept for tomorrow", "The drive, then the cloud"] ] },
    { t: "p", x: `Now the honest part of any summary: the limits. First, the journey has no gatekeeper. Whatever comes in — wrong price, crooked scan, misheard word — is processed faithfully and output confidently. The screen never looks embarrassed when the answer is wrong. Second, fast is not the same as correct: the four stages complete in a blink whether the inputs were right or wrong, which means errors travel the whole journey at the same speed as truths.` },
    { t: "callout", style: "warn", x: "The professional placing of the human check: at the door (input) — care stops errors cheaply — and at the exit (output) — the spot-check catches what slipped past. The middle of the journey is the machine's muscle; the two ends belong to people. Every later stage of this academy, including the AI you will build, keeps that shape." },
    { t: "exercise", prompt: "Trace it yourself: Amara's end-of-day report. Customers' purchases were recorded during the day; at 6pm she taps 'Day summary' and the report appears; she reads one line against a paper receipt, then archives the report. Write the four stages for this task, naming the device or part at each stop.",
      hint: "Purchases were recorded at the till (input). What was tapped, what ran, what appeared, what was archived?",
      solution: "Input — each purchase typed on the till during the day. Processing — the summary computed by the processor from RAM-loaded records. Output — the report on screen and printer. Storage — the report archived to the drive or cloud. And the human check sits exactly where this lesson put it: at the exit, one line against one paper receipt, before anyone trusts the day's numbers." },
  ],
  quiz: [
    { q: "Put Zoe's photo journey in the right order.", options: ["Storage, output, processing, input", "Input, processing, output, storage", "Output, input, storage, processing", "Processing, input, storage, output"], answer: 1,
      why: "In through the camera, changed by the processor, shown on screen, kept on the drive — every task, same order." },
    { q: "Which limit does 'the journey has no gatekeeper' describe?", options: ["Computers are slow", "Whatever comes in is processed faithfully and output confidently — right or wrong", "Storage fills up", "Screens are dim"], answer: 1,
      why: "No stage of the machine questions its inputs. The screen never looks embarrassed — care must happen at the doors." },
    { q: "Where do the human checks belong in the journey?", options: ["In the middle, during processing", "At the two ends — care at input, spot-check at output", "Nowhere — machines handle it", "Only after storage"], answer: 1,
      why: "Input care stops errors cheaply; the output spot-check catches what slipped past. The middle is the machine's tireless muscle." },
    { q: "Which stop of Amara's day report is 'she reads one line against a paper receipt'?", options: ["Input", "Processing", "The output spot-check", "Storage"], answer: 2,
      why: "The report was already computed and shown; checking it against reality is the human exit-check — a habit, not a stage of the machine." },
  ],
});
