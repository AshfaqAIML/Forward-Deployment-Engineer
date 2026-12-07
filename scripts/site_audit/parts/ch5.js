/* ---------------- Course: Computer Literacy (Stage 1) — Module 1, Chapter 5 ---------------- */

lesson({
  id: "li-13", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Different Types of Computers", minutes: 30,
  title: "The four personal shapes",
  objectives: ["Name the four personal computer shapes", "Compare their strengths and weaknesses", "Choose the right shape for a given job"],
  blocks: [
    { t: "p", x: `A desktop with a tower under the desk, a laptop that folds shut, a tablet you carry under an arm, a phone in your pocket — four shapes, and inside each one the exact same ideas you now own: instructions and data, hardware and software, a manager, the four stages. The differences are only in how the parts are arranged and how much muscle each shape carries.` },
    { t: "table", caption: "The four shapes, compared honestly", headers: ["Shape", "Power", "Portability", "Input comfort", "Best at"], rows: [
      ["Desktop (screen, tower, full keyboard)", "Most muscle, easiest to repair part by part", "None — it lives on the desk", "Best keyboard and mouse for long work", "Heavy steady work: big spreadsheets, all-day use"],
      ["Laptop", "Near-desktop muscle", "Folds and travels in a bag", "Good keyboard, small screen", "The working compromise: office power that travels"],
      ["Tablet", "Lighter muscle, longer battery", "Under one arm, all day", "Touchscreen only; typing long text tires", "Reading, checking, showing, light till work"],
      ["Smartphone", "Enough muscle for daily jobs", "Always with you — the decisive strength", "Smallest typing surface", "Messages, photos, payments, quick answers"] ] },
    { t: "p", x: `One family, one of each — watch the choice principle at work. Amara keeps a desktop at the bakery's back office for the accounts: hours of spreadsheet work want the big screen and the real keyboard. Kofi takes a tablet to the market stall: light, all-day battery, and the till app needs only taps. Zoe runs the bakery's social photos from her phone, because the camera and the customers are both in her pocket. Nobody chose by fashion; each chose by the work.` },
    { t: "callout", style: "info", x: "When a beginner asks 'which computer should I buy?', the honest answer is a job answer, not a brand answer: What work? How long each day? Where? The table above turns that answer into a choice — and the same job-first reasoning is what you will later use to recommend machines to customers." },
    { t: "p", x: `A caution before the next lesson: muscle is not the only difference, but it is the one adverts sell. The numbers that describe muscle — processor speed, memory size, storage size — mean little until the hardware module teaches you what each honestly buys. Until then, judge shapes by the work they do, and treat 'it felt fast in the shop' as a feeling, not a measurement.` },
  ],
  quiz: [
    { q: "Amara does four hours of spreadsheet work each evening. Which shape fits the job best?", options: ["Phone", "Tablet", "Desktop — big screen, full keyboard, all-day comfort", "Any shape; they are identical"], answer: 2,
      why: "The job decides: long typing and big tables want the desktop's input comfort and steady muscle." },
    { q: "What is the smartphone's decisive strength?", options: ["The most processor muscle", "The biggest screen", "It is always with you", "The best keyboard"], answer: 2,
      why: "Not power — presence. The phone wins the jobs that happen wherever you are: messages, photos, payments, quick answers." },
    { q: "Which is easiest to repair part by part?", options: ["Phone", "Tablet", "Laptop", "Desktop"], answer: 3,
      why: "The tower's parts are big, separate and swappable — one reason offices keep desktops for steady work." },
    { q: "What is identical across all four shapes?", options: ["Screen size", "Battery life", "The ideas: instructions and data, OS, the four stages", "Price"], answer: 2,
      why: "Every shape arranges the same parts differently — this module's concepts travel to all of them unchanged." },
  ],
});

lesson({
  id: "li-14", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Different Types of Computers", minutes: 30,
  title: "Beyond your pocket: servers, hidden computers, and the cloud",
  objectives: ["Define a server in one sentence", "Name three places computers hide", "Explain what the cloud honestly is"],
  blocks: [
    { t: "p", x: `Your pocket is not where computers end — it is where the visible ones end. When a customer taps a card at the bakery, the terminal talks, through the mobile network, to a bank's computer hundreds of kilometres away. That machine is called a server: a computer with no screen of its own, built to be always on, and to answer many other machines at once. Your phone asks; the server answers. The same pattern carries every website you open and every message you send.` },
    { t: "table", caption: "Personal computer versus server", headers: ["Question", "Personal computer", "Server"], rows: [
      ["Who uses it?", "One person, directly", "Many machines and people, indirectly"],
      ["When is it on?", "When you work", "Always — that is the point"],
      ["Where do you meet it?", "In your hands or on your desk", "In a data centre you never see"],
      ["Its job", "Your work", "Answering requests — pages, payments, messages"] ] },
    { t: "p", x: `Now look closer at the bakery itself: computers hide in plain sight. The oven has one — a tiny computer that holds the temperature programme. The delivery van has several — one managing the engine, one behind the dashboard. The card terminal is a small computer that talks to bigger ones. These hidden workers are called embedded computers: computers inside other machines, doing one job, unseen. They run your washing machine, lifts, and traffic lights exactly the same way.` },
    { t: "p", x: `And the cloud? The honest definition is smaller than the word sounds: the cloud is other people's servers, reached through the internet. When the till's records are 'saved to the cloud', they are saved onto a server in a data centre — a building of always-on machines — that the bakery rents a corner of, along with thousands of other businesses. Nothing floats; everything lives in a cabinet on the ground, someone else's, paid for monthly.` },
    { t: "callout", style: "info", x: "Why does an FDE course introduce servers on day one? Because the job ends here: a Forward Deployed Engineer's work is placing software and data onto customers' machines — increasingly those servers — and proving it answers correctly. In Stage 13 you will run a server yourself; it will look exactly like the table above." },
  ],
  quiz: [
    { q: "What is a server?", options: ["A bigger, faster phone", "A computer built to be always on and answer many machines' requests", "The waiter at the bakery", "A program that shows files"], answer: 1,
      why: "No screen of its own; always on; answers requests — pages, payments, messages — for many machines at once." },
    { q: "The oven's temperature controller is an example of…", options: ["A server", "An embedded computer — a computer hidden inside another machine", "The cloud", "A personal computer"], answer: 1,
      why: "Embedded computers do one job inside another machine — ovens, engines, lifts, washing machines." },
    { q: "'Saved to the cloud' honestly means…", options: ["The file floats on the internet", "The file was saved onto other people's servers, reached through the internet", "The file was deleted from your machine", "The file became air"], answer: 1,
      why: "Nothing floats: data lands in a cabinet in a data centre — someone else's server, rented monthly." },
    { q: "When the customer taps a card, the terminal…", options: ["Stores the payment on its own only", "Asks the bank's server — a request-and-answer pattern", "Prints money", "Phones the bakery owner"], answer: 1,
      why: "Your device asks; the server answers. The same pattern carries every website and message you use." },
  ],
});

lesson({
  id: "li-15", course: "lit1", stage: "s1", module: "Getting to Know Computers", chapter: "Different Types of Computers", minutes: 30,
  title: "The module's close: one story, and what comes next",
  objectives: ["Retell the module as one bakery story", "Pass the module checklist for your own household", "Name what the next module examines"],
  blocks: [
    { t: "p", x: `Five chapters, and everything happened at one Saturday market stall. Watch the whole module in a single story. At 7am Kofi unpacks the tablet (a personal shape chosen for the job — light, all-day battery) and taps the till app (a stored list of instructions, copied to working memory by the manager — the operating system). A customer orders: Kofi taps 'coffee cake x 2' (input, the front of the house), the processor multiplies 2 by 4.50 on its RAM bench (processing — the kitchen), the screen shows 9.00 (output), the tap of a card asks a bank's server far away (beyond your pocket), and the receipt is archived to the drive and the cloud (storage). One story, every idea.` },
    { t: "ul", items: [
      "A computer is a machine that follows instructions to change information — never smart, always exact.",
      "Two halves: hardware you touch, software you cannot; both needed, bought and fixed in different ways.",
      "One manager: the operating system shares memory, guards hardware and starts every app.",
      "Four stages: input, processing, output, storage — with the human check at the two ends.",
      "Many shapes: desktop to phone for people; servers and embedded machines beyond your pocket, and the cloud is other people's servers." ] },
    { t: "exercise", prompt: "The module's practical checklist — the first step of project P1.0. On paper, for your own household: (1) list every computer you live with, including the hidden ones; (2) beside each, name its shape and one job it was chosen for; (3) mark which jobs depend on another machine elsewhere. Ten honest minutes, no technology needed.",
      hint: "Include the ones without screens: the oven, the router, the car, the TV remote's partner.",
      solution: "A strong answer lists at least four items, names each a shape (phone, tablet, laptop, embedded...), ties each to one chosen job — 'the tablet was bought for the stall' — and marks at least one that depends on a server: the card terminal, the streaming TV, the cloud backup. Keep the paper; Module 4 turns it into your household's folder plan." },
    { t: "callout", style: "info", x: "Your knowledge checks are behind you if you answered honestly — verification is this academy's first habit. The module checklist you just did is the evidence: writing beats remembering, and checking beats assuming." },
    { t: "p", x: `What comes next: the machine opens its case. Module 2 examines the hardware itself, part by part — the processor's chip and what a gigahertz honestly buys, the working memory that is a desk, the storage cabinet and what a terabyte truly holds, and every port and cable on the wall. You will never again read a computer advert the same way. Bring the story with you: the bakery stays open in every lesson of this course.` },
  ],
  quiz: [
    { q: "In the closing story, what part did the operating system play when Kofi tapped the till app?", options: ["It multiplied the prices", "It found the app's instructions, cleared working memory, and started the program", "It printed the receipt", "It contacted the bank"], answer: 1,
      why: "The manager does the hiring: apps never start themselves — the OS loads them onto the bench and sets them running." },
    { q: "Which idea explains why the same wrong price appears on every receipt?", options: ["The four shapes", "The machine follows instructions exactly — consistency, not correctness", "The cloud", "Embedded computers"], answer: 1,
      why: "One wrong input, faithfully processed forever — the reason the human spot-check lives at input and output." },
    { q: "Which item belongs in the 'beyond your pocket' group?", options: ["The laptop on the desk", "The tablet at the stall", "The bank's server answering the card terminal", "The phone in your pocket"], answer: 2,
      why: "Servers, hidden embedded machines and the cloud make up the invisible half of computing — and later, your working life." },
    { q: "Module 2 opens with…", options: ["Programming in Python", "The hardware itself, part by part — processor, memory, storage, ports", "The internet", "Job interviews"], answer: 1,
      why: "The case comes off: what each part does, and what the numbers in adverts honestly mean." },
  ],
});
