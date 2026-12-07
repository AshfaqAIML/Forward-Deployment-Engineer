/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 2 ---------------- */

lesson({
  id: "li-4", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Why Do We Use Computers?", minutes: 30,
  title: "Four big reasons people use computers",
  objectives: ["Name the four big reasons people use computers", "Match each reason to a bakery example", "State the condition under which machine accuracy holds"],
  blocks: [
    { t: "p", x: `Why does a family that baked bread for decades without a computer suddenly want one? Not fashion — arithmetic. Last quarter the bakery sold to 144 customers at the weekend market. Adding those takings by hand took Kofi most of Sunday evening. In the till's monthly summary the same addition finishes before he lifts his pen from the desk. The four big reasons people reach for a computer are exactly the four ways it beats hand work.` },
    { t: "ul", items: [
      "Speed — it repeats each small step billions of times a second. An evening's adding becomes a moment's work.",
      "Volume without fatigue — the 144th customer's receipt is as careful as the 1st. Machines do not get tired, bored or careless at 5pm.",
      "Consistency — the same instructions on the same data give the same result, every single time. A person re-checking 144 lines will drift; the machine will not.",
      "Storage and retrieval — thousands of records stay findable. 'Every receipt from March with a total above forty' is a question the till answers in seconds; a shoebox of paper cannot answer it at all." ] },
    { t: "p", x: `Now the condition attached to the third reason, and the most important sentence in this lesson: consistency is not the same as correctness. The machine is consistent with whatever it was given. If Amara types 4.5 for a cake that costs 4.50, every single receipt for that cake is wrong in exactly the same way — perfectly, consistently, 144 times. The machine's accuracy holds only when the data and the instructions going in are right.` },
    { t: "callout", style: "warn", x: "Trust the machine with speed, volume, consistency and storage. Never trust it with judgement about whether the inputs were right. That check — spot one receipt against the real order — is the human's job, and it takes a minute a day." },
    { t: "p", x: `Notice what was not on the list: understanding, taste, honesty, judgement. Nobody buys a computer because it understands cake. The four big reasons are all muscle, not mind. Keep the list; in the next lesson you will meet the mirror image — the four things people still do better — and the working partnership the two sides form.` },
  ],
  quiz: [
    { q: "The four big reasons people use computers are…", options: ["Speed, fatigue-free volume, consistency, storage and retrieval", "Chatting, shopping, games and videos", "Speed, smartness, honesty, memory", "Typing, printing, scanning, emailing"], answer: 0,
      why: "All four are 'muscle' strengths: fast repetition, tireless volume, identical results, and instantly findable records." },
    { q: "What does 'the 144th receipt is as careful as the 1st' illustrate?", options: ["Speed", "Volume without fatigue", "Storage", "Understanding"], answer: 1,
      why: "Humans drift when tired; machines repeat step 144 exactly like step 1. That is fatigue-free volume." },
    { q: "Every March receipt is wrong by exactly the same 50 pence. Why?", options: ["The machine made 144 mistakes", "Consistency met a wrong input — one wrong price, faithfully used every time", "Machines drift like people do", "The printer failed"], answer: 1,
      why: "Consistency is not correctness: the machine used a wrong input perfectly, 144 times. Spot-checking one receipt would have caught it in a minute." },
    { q: "Which question can the till's records answer in seconds that a shoebox of paper cannot?", options: ["What does a cake weigh?", "'Every March receipt above forty' — filtered retrieval", "Why a customer was unhappy", "Whether the price is fair"], answer: 1,
      why: "Storage and retrieval: findable records answer filtered questions instantly. Judgement questions ('was the price fair?') remain human." },
  ],
});

lesson({
  id: "li-5", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Why Do We Use Computers?", minutes: 30,
  title: "The partnership: what machines do best, what people do best",
  objectives: ["List what machines do best and what people do best", "Divide one real task between human and machine", "Describe the working loop that keeps results trustworthy"],
  blocks: [
    { t: "p", x: `The last lesson praised the machine's muscle. This one draws the honest dividing line, because the best work in every office — and every FDE engagement — is a partnership, not a handover. Look at the bakery's Saturday stock task. Counting what is left on every tray: a machine could do it in seconds — if a human had defined 'left', 'tray' and 'count'. Deciding whether the leftovers mean 'bake more' or 'stop wasting flour': a human question, because it needs context no machine has.` },
    { t: "table", caption: "The dividing line, in plain words", headers: ["Machines do best", "People do best"], rows: [
      ["Fast, exact repetition", "Noticing that the question itself is wrong"],
      ["Tireless volume — thousands of lines", "Understanding goals, customers and context"],
      ["Identical results every run", "Judgement calls when information is missing"],
      ["Instant retrieval of records", "Responsibility — a machine cannot be blamed or trusted with a decision"] ] },
    { t: "p", x: `From that line comes the working loop used everywhere in this academy and, later, in your career: the human sets the goal and the rules; the machine does the volume work; the human checks the result before anyone relies on it. Amara defines what the till should total. The till totals it. Amara reads one receipt against one real order before the summary goes to the accountant. Each side does what it is best at, and the result is better than either side alone.` },
    { t: "exercise", prompt: "Divide this month's bakery task between human and machine: 'Tell us which three products to keep, using sales records.' Write, for each of the three steps — gathering records, computing the ranking, choosing the three — whether the human or the machine does it, and why.",
      hint: "Ask of each step: does it need volume and exactness, or goals and judgement?",
      solution: "Gathering and computing: the machine — thousands of lines, identical rules, no fatigue. Choosing the three: the human — the records say what sold, but 'keep' weighs margins, oven time, staffing and customers' feelings. A machine can rank; only people can decide. Checking the ranking against one week you remember: human, again." },
    { t: "callout", style: "info", x: "This loop has a name you will use professionally: the human stays in the loop. When you later build AI assistants for customers, the same rule returns — the system drafts and computes; a person reviews; the final word stays human." },
    { t: "p", x: `One caution before the next lesson: the dividing line is about work, not worth. Saying the machine handles repetition is not saying people are slow computers. People are the goal-setters, meaning-makers and responsibility-carriers; machines are the tireless clerks. Keep the partnership respectful in both directions and the work is honest — which is why the academy's first value, verification, is a human act on purpose.` },
  ],
  quiz: [
    { q: "Which task belongs on the machine's side of the line?", options: ["Deciding what 'good sales' means this season", "Adding 3,000 receipt lines identically every month", "Choosing which three products to keep", "Taking responsibility for the report"], answer: 1,
      why: "Volume, exactness and identical repetition are machine strengths. Goals, judgement and responsibility stay with people." },
    { q: "What is the working loop described in this lesson?", options: ["Machine works, human relaxes", "Human sets goal and rules, machine does volume work, human checks before trusting", "Human does half the typing, machine the other half", "Machine sets the rules, human follows them"], answer: 1,
      why: "Each side does what it is best at, and the human check closes the loop — the same loop you will build around AI systems later." },
    { q: "Why is verification a human act 'on purpose'?", options: ["Machines are too slow for checking", "A machine can be consistent with wrong inputs; only a person can judge whether inputs and results make sense", "Checking is unpleasant", "The academy could not automate it"], answer: 1,
      why: "Consistency is not correctness. Judgement about whether the inputs were right — and what the result means — is the human half of the partnership." },
    { q: "The till ranks 'top three sellers' perfectly. Who decides what 'keep' means?", options: ["The machine, from the ranking", "The human — ranking is computing; keeping is a decision with context", "The accountant's software", "Nobody; keep is automatic"], answer: 1,
      why: "A machine can rank records; only people can weigh margins, oven time and customers. Decisions carry responsibility, which machines cannot hold." },
  ],
});

lesson({
  id: "li-6", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Why Do We Use Computers?", minutes: 30,
  title: "The honest price: costs, dependence, and safety",
  objectives: ["Name the honest costs of using computers", "Explain how dependence is managed rather than avoided", "Describe how a small input error scales into a large problem"],
  blocks: [
    { t: "p", x: `The adverts show only the benefits. A course that calls itself honest has to show the bill. When the bakery bought its tablet and till system, the true cost was never just the price on the box — and a beginner who expects only convenience gets ambushed later. Here is the honest price, item by item.` },
    { t: "ul", items: [
      "Money — the device, then the accessories, then the subscriptions (the till app, the cloud backup), then repairs. Computers are a running cost, like flour, not a one-time purchase.",
      "Learning time — every new system charges hours before it saves them. Kofi's first month with the till cost more time than the notebook did.",
      "Dependence — once orders live in the till, a dead battery stops orders. The tool you rely on is a tool you are exposed to.",
      "Scaled mistakes — a machine applies one wrong input to every single record, at full speed. Hand-work mistakes are small; machine mistakes are industrial.",
      "Safety — valuable records attract thieves. The notebook was hard to steal from a distance; an online account is not." ] },
    { t: "p", x: `Take dependence seriously, because it cannot be avoided — only managed. Market day story: the card terminal lost its connection at 9am. Amara did not panic, because the plan was already written: the paper receipt book came out of the drawer, totals were re-entered at noon, and the day survived. Managed dependence looks like this — a paper backup, a phone hotspot, a written Friday procedure. The honest aim is not independence from machines; it is a fallback for the hours they fail.` },
    { t: "callout", style: "warn", x: "The scaled-mistake rule deserves a box of its own: a wrong price typed once into the till was charged to 144 customers before anyone noticed. Small cause, industrial effect. The cure is not suspicion of machines — it is the spot-check habit: verify one record early, before the error multiplies." },
    { t: "p", x: `So does the bill outweigh the benefit? No — and pretending it might is as dishonest as the adverts. Weighed fairly: the bakery pays perhaps thirty pounds a month in running costs, and gets back Sunday evenings, fewer pricing mistakes (after the one that taught them the spot-check), and records that answer questions instantly. The honest conclusion: use computers where their four strengths beat hand work, pay the running costs with eyes open, and manage every dependence with a fallback. That is what a professional does — and from now on, what you do.` },
  ],
  quiz: [
    { q: "Which item is NOT part of the honest price of the bakery's computer use?", options: ["Subscriptions and repairs", "Learning time before time is saved", "Dependence with no possible fallback", "Small errors scaling to every record"], answer: 2,
      why: "Dependence is real but manageable — paper backup, hotspot, written procedure. 'No possible fallback' is the myth; fallbacks are the management." },
    { q: "Why did Amara's card-terminal failure cost almost nothing?", options: ["She avoided depending on machines at all", "A written fallback existed — the paper receipt book and a re-entry procedure", "The terminal fixed itself", "Customers paid later anyway"], answer: 1,
      why: "Dependence is managed, not avoided: a rehearsed fallback turns a 9am crisis into a small detour." },
    { q: "One wrong price was charged to 144 customers. What is the lesson?", options: ["Never use tills", "Machine mistakes scale — spot-check one record early, before the error multiplies", "Customers should check prices", "Printers cause errors"], answer: 1,
      why: "A small input error becomes an industrial mistake at machine speed. The one-minute spot-check catches it before multiplication." },
    { q: "What is the honest verdict on the bakery's computer use?", options: ["Pure profit, no downside", "Not worth the cost", "Worth it where the four strengths beat hand work — with costs paid knowingly and fallbacks written", "Only worth it for large companies"], answer: 2,
      why: "Weigh the bill honestly: running costs and fallbacks on one side, speed, volume, consistency and retrieval on the other." },
  ],
});
