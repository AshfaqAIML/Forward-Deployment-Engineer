/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 1 ---------------- */

lesson({
  id: "li-1", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "What Is a Computer?", minutes: 30,
  title: "What a computer really does",
  objectives: ["Define a computer in one plain sentence", "Separate what a computer is from what it is not", "Name the three things every computer does"],
  blocks: [
    { t: "p", x: `Strip away the screens, cables and shopping advice, and a computer is a machine that follows instructions to change information. The instructions are called a program — a list of steps written in advance by a person. The information is called data: numbers, words, pictures, sounds. The machine reads the steps, changes the data, and hands the result back. That is the whole job. Everything else — every app, every website, every game — is that job repeated very fast.` },
    { t: "p", x: `Here is the same idea in the bakery this academy keeps returning to. Kofi, who retired before offices used computers, totals the week's cake orders in a notebook: thirty-one lines, each multiplied by its price, then added. One evening's careful work — and one smudged 7 can quietly become a 1. His daughter Amara types the same orders into a spreadsheet and presses a key: the machine multiplies and adds all thirty-one lines in less time than a blink. Nothing magical happened. The machine simply followed the spreadsheet's built-in instructions, on data Kofi's family typed in.` },
    { t: "table", caption: "The three things every computer does", headers: ["Act", "Plain meaning", "In the bakery"], rows: [
      ["Take in information", "Receives data from a person or a machine", "Kofi types the 31 orders into the spreadsheet"],
      ["Change information", "Follows its instructions on that data", "The machine multiplies and adds every line"],
      ["Give information back", "Shows or stores the result", "The weekly total appears on screen, ready to print"] ] },
    { t: "callout", style: "info", x: "Keep this one sentence: a computer is a machine that follows instructions to change information. If you can say that, you already understand more than most people who own one." },
    { t: "p", x: `Now the honest half of the definition. A computer is not smart. It does not understand the bakery, the numbers or you. It does not want anything and it does not think. It follows instructions exactly as written — including the wrong ones. If the price cell points at the wrong row, the machine multiplies the wrong numbers perfectly, at full speed, without a flicker of doubt. That is why this academy teaches one habit from the very first lesson: ${T("verification", "verification")} — a person checks the result before anyone trusts it.` },
  ],
  quiz: [
    { q: "Which sentence defines a computer most honestly?", options: ["A smart machine that understands what you want", "A machine that follows instructions to change information", "A device for browsing the internet and playing games", "A calculator with a screen attached"], answer: 1,
      why: "The definition has three parts: instructions (the program), data (the information), and change (the processing). Understanding is not on the list." },
    { q: "Amara's spreadsheet gives a different weekly total from Kofi's notebook. The most likely first suspect is…", options: ["The machine made a thinking error", "The machine is too old for the data", "A wrong price or a wrong cell was entered — data or instructions", "Spreadsheets always round wrongly"], answer: 2,
      why: "The machine follows instructions exactly. When the result is wrong, first check the data and the instructions — not the machine's effort." },
    { q: "What are the three things every computer does?", options: ["Think, learn and remember", "Type, print and save", "Take in information, change it, give it back", "Connect, download and upload"], answer: 2,
      why: "Input, processing, output — the same three acts from a phone to a bank's machine, whatever words the advert uses." },
  ],
});

lesson({
  id: "li-2", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "What Is a Computer?", minutes: 30,
  title: "Hardware and software: the two halves",
  objectives: ["Define hardware and software in one sentence each", "Sort real examples into the correct half", "Explain why a computer needs both halves to do anything"],
  blocks: [
    { t: "p", x: `Every computer is really two different things sharing one case. The parts you can touch — the keyboard, the screen, the chips inside — are called hardware. The instructions you cannot touch — the operating system, the apps, the spreadsheet program itself — are called software. Hardware is the machine; software is the instructions the machine follows. Neither half can do anything alone.` },
    { t: "p", x: `The kitchen analogy makes the pair memorable. Hardware without software is a fully fitted kitchen with no recipes and no cook: gleaming, useless. Software without hardware is a perfect recipe book with no kitchen, no ingredients and no cook: clever, equally useless. The meal — the finished work you actually wanted — needs both: machinery to act, and instructions to direct the acting.` },
    { t: "table", caption: "Sorting the halves: name what each example is", headers: ["Example", "Half", "Why"], rows: [
      ["The screen showing the cake order", "Hardware", "A physical part; it shows the result"],
      ["The spreadsheet program", "Software", "A stored list of instructions; you cannot touch it"],
      ["The keyboard", "Hardware", "A physical part that takes in your typing"],
      ["The till app's price list", "Software", "Stored instructions and data, not a physical thing"] ] },
    { t: "callout", style: "warn", x: "Common beginner mistake: seeing 'the computer is broken' as one problem. It is always one of the halves. Frozen screen but the machine is lit and warm? Often software. Dead screen, no lights, no fan? Often hardware — power, screen or a part inside. Naming the half is the first step of every honest repair conversation." },
    { t: "p", x: `Why does the split matter beyond repairs? Because the two halves are bought, fixed and improved in different ways. Hardware is bought once and wears out or breaks; software is copied, updated and replaced — usually without touching a screwdriver. When Amara's tablet received a new version of its till app overnight, nothing physical changed: new instructions simply replaced the old ones. Hold onto that idea. In later stages of this programme, the software you write yourself becomes exactly that — instructions you place onto someone else's hardware.` },
  ],
  quiz: [
    { q: "Which pair is BOTH hardware?", options: ["A printer and a photo-editing app", "A screen and a keyboard", "An operating system and a screen", "A till app and a card reader"], answer: 1,
      why: "Screen and keyboard are both physical parts. The app and the operating system are instructions — software." },
    { q: "'Software without hardware is a recipe book with no kitchen.' What does that mean?", options: ["Software is cheaper than hardware", "Instructions can do no work without a machine to run them", "Recipes should be kept in kitchens", "Hardware breaks more often"], answer: 1,
      why: "The recipe (software) directs; the kitchen (hardware) acts. Work needs both halves present." },
    { q: "Amara's tablet updated its till app overnight. What changed?", options: ["New parts were fitted inside the tablet", "The screen was replaced", "The old instructions were replaced with new ones — software only", "The tablet's memory chips grew"], answer: 2,
      why: "An update is new software: new instructions copied over the old. No physical part changes." },
    { q: "A frozen screen on a machine that is still lit and warm suggests…", options: ["Hardware failure, certainly", "Often a software problem — the instructions are stuck", "The keyboard is broken", "Nothing; screens freeze by themselves"], answer: 1,
      why: "Power is flowing and parts respond, but the program has stopped following its instructions properly. First suspect: software." },
  ],
});

lesson({
  id: "li-3", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "What Is a Computer?", minutes: 30,
  title: "The operating system: your computer's manager",
  objectives: ["Say what an operating system manages", "Name three operating systems you will meet", "Describe what the operating system does when you open an app"],
  blocks: [
    { t: "p", x: `Every computer has one special program that runs before all others and never stops while the machine is on: the operating system, usually written OS. You rarely notice it, because good managing is quiet. The operating system is the machine's manager: it starts and stops programs, shares the machine's memory between them, hands out turns on the processor, talks to the hardware on every program's behalf, and shows you your files and folders. When you tap an app icon, you are really asking the OS — and the OS does the hiring.` },
    { t: "p", x: `Picture the family bakery on a Saturday. The staff — a till app, a messaging app, a camera — are like specialist workers. None of them may walk into the kitchen, grab the oven or dip into the till drawer directly; that way lies chaos. Every request goes through the manager: the OS decides which worker gets which table (memory), passes whose order to the kitchen next (the processor and hardware), keeps the record book (your files), and steps in when a worker misbehaves — a frozen app is closed by the OS, not by you. One manager, many guests, no collisions.` },
    { t: "table", caption: "Operating systems you will actually meet", headers: ["Operating system", "Where you meet it", "Note for later"], rows: [
      ["Windows", "Most office and home desktops and laptops", "The business world's default; most FDE customers run it"],
      ["macOS", "Apple laptops and desktops", "Popular in design and startup teams"],
      ["Android and iOS", "Phones and tablets", "The pocket computers most people use daily"],
      ["Linux", "Behind the scenes — servers, tills, cloud machines", "You will work with Linux servers in later stages of this programme"] ] },
    { t: "callout", style: "info", x: "Why should a beginner care about the manager? Because almost every practical question — can I install this app, why is everything slow, where did my file go, is this update safe — is really a question about what the operating system allows, shares or shows. Later in this course you will meet Windows and Linux properly; in Stage 7 you will work inside Linux every day." },
    { t: "p", x: `So when Zoe taps the till app on the bakery tablet: the manager (Android, in this case) finds the app's instructions, clears it a working space in memory, starts feeding its steps to the processor, and draws its window on the screen. The app never touched the hardware directly — the manager did everything on its behalf. Understanding the manager is understanding why computers stay orderly with a dozen programs open — and, one day soon for you, why servers stay orderly with a dozen customers' programs running at once.` },
  ],
  quiz: [
    { q: "What is the operating system's job, in one phrase?", options: ["Making the computer faster than other computers", "Managing programs, memory, hardware access and files", "Connecting to the internet", "Protecting the screen from damage"], answer: 1,
      why: "The OS manages: it starts and stops programs, shares memory and processor turns, and speaks to hardware on every program's behalf." },
    { q: "Where will you most likely meet Linux in this programme?", options: ["On your phone only", "On servers and cloud machines, from Stage 7 onward", "Nowhere — it is obsolete", "Only in old tills"], answer: 1,
      why: "Linux quietly runs most servers; this programme teaches it as a daily working tool in the developer-tools stages." },
    { q: "You tap an app icon. Who finds the app and starts it?", options: ["The app starts itself", "The operating system — the manager does the hiring", "The screen", "The internet connection"], answer: 1,
      why: "Apps never start themselves or touch hardware directly; the OS finds their instructions, clears memory, and feeds steps to the processor." },
    { q: "Two apps are open at once. What keeps them from grabbing each other's work?", options: ["Polite behaviour between apps", "The operating system shares memory and processor turns between them", "The screen draws them apart", "Nothing — collisions are common"], answer: 1,
      why: "Memory and processor access are shared out by the OS manager — the quiet job that keeps a dozen programs orderly." },
  ],
});
