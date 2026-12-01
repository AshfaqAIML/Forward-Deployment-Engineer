// Course 1 (lit1) — Chapter 5 content, part E: independent exercises,
// revision summary, engineering connection, and the separate answer key.

module.exports = {

  exercises: {
    intro: "The module's final nine questions. Try them all before looking at any answer — and notice, as you work, how many of them you can now answer in your own words without effort that five chapters ago would have been impossible. Answers are in the Answer Key at the very end, as always kept separate.",
    beginner: [
      { q: "B1. Name the four personal shapes, and one honest strength of each.", hint: "Figure 5.1's four columns: what does each do best that the others do less well?" },
      { q: "B2. What is an embedded computer? Give two examples from your own home or street.", hint: "Hidden inside another machine, one fixed job, set by its maker." },
      { q: "B3. In one sentence, what is the cloud?", hint: "The demystified sentence from Lesson 2 — other people's machines, reached through the internet." },
    ],
    intermediate: [
      { q: "I1. A journalist writes at a desk but travels monthly; a child watches films and plays learning games at home. Recommend a shape for each, defending each with the three questions (work, distance, hands).", hint: "The journalist has two needs — which single shape covers both? For the child, ask how much typing the work truly involves." },
      { q: "I2. Explain why a server has no screen of its own, and why that is not a limitation. Use stage language.", hint: "Whose screen does a server's output travel to? Where do its requests come from?" },
      { q: "I3. Your cloud-stored photos open instantly on your phone at home but slowly in the countryside. Name the stage and the limit involved, and the remedy.", hint: "Chapter 4's third limit — the road. Where do the photos actually live, and what decides the speed of the trip?" },
    ],
    challenging: [
      { q: "C1. A school with a small budget must equip a classroom for thirty learners: shared documents, research browsing, and the school's administration. Propose an arrangement of shapes, name what each serves, and defend the choice against buying thirty laptops.", hint: "Ask what work each group of users truly has, and whether the work is simultaneous. What does a server plus fewer, larger machines buy that thirty laptops do not?" },
      { q: "C2. A friend argues: phones have made other computers pointless — sell the laptop, keep the phone. Write the counter-argument in four sentences, using at least three module terms (shape, work, distance, hands, bench, storeroom, stages).", hint: "Use the shoe argument: the question is never which shape wins, but which shape fits which work. What can a laptop's keyboard and screen do for long work that a pocket slab cannot?" },
      { q: "C3. The module in one paragraph: write six to eight sentences covering all five chapters — machine, reasons, inside, stages, shapes — and end with one sentence on what you want from the next module. This is the module's exit ticket; keep the paragraph.", hint: "Lesson 3's story is your scaffold: four stages and two halves; the four reasons and the partnership; switches and the cycle; the bench, the storeroom, and the ladder; the shapes and the spectrum." },
    ],
  },

  revision: [
    "Four personal shapes, four strengths: the desktop (sturdiest, cheapest for heavy work, easiest to repair), the laptop (the whole computer that travels), the tablet (the light slab of reading and watching), the phone (the always computer — first and only computer of most people).",
    "Choosing is a three-question skill: what work (heavy or light), what distance (one desk or daily travel), what hands (keys or touch). Shape first, numbers second — a wrong shape is not fixed by any number.",
    "Beyond the pocket: servers serve many users at once (no screen needed — their users are elsewhere); embedded computers hide inside other machines, one fixed job each; supercomputers run science at national scale. The stages never change; size, speed, and who is served change.",
    "The cloud is other people's servers, reached through the internet — a rented storeroom across town. It buys survival (backup) and portability (any machine), and it costs the road (no network, no files) and trust (a company keeps your data).",
    "Second machines should differ from first machines: let light work drain away to the tablet so the heavy machine stays free for heavy work. Shape choice is household architecture.",
    "The module in one sentence: a fast, literal machine — four stages, two halves, one manager — that comes in every size from a hidden chip to a national laboratory, and always serves a partnership in which people keep the what and why.",
    "Before the next module, do the inventory aloud without notes: the four stages, the partnership, the units ladder, the three limits, the spectrum. Whatever you can say unprompted is yours; whatever stumbles is one re-read away.",
  ],

  engineering: [
    "Programming: every program you will ever write will run on some shape from this chapter's spectrum, and the shape shapes the code — a phone app respects battery and touch; a server program respects many users at once; an embedded program lives inside one fixed job. Choosing the target shape is one of the first questions of software design.",
    "Data work: analysts move data between personal machines and servers daily — the storeroom, the road, and the rented storeroom across town. The size spectrum tells you where a dataset lives, and the units ladder tells you whether moving it is a moment's work or an overnight job.",
    "Artificial intelligence: an AI assistant on your phone is a partnership of shapes — a small program on the pocket slab, talking along the road to enormous server machines where the heavy model actually runs. Understanding that split is understanding why some AI features work offline and others do not.",
    "FDE work (Forward Deployed Engineering): our engineers arrive at customer sites to find every shape of this chapter already there — desktops and phones in offices, servers in cupboards, embedded computers in the factory line — and their first survey is exactly this chapter practised professionally: inventory the shapes, name their stages, and find where the new software must fit.",
    "Module closed: Computer Literacy and Digital Fundamentals continues in the next module with the practical crafts — files and folders, everyday software, safety as habit, and confident use of the shapes you have met. Everything there stands on everything here; the foundation is poured.",
  ],

  answers: [
    {
      ref: "B1",
      answer: [
        "Desktop, laptop, tablet, phone.",
        "One honest strength each: the desktop — biggest parts for the price and the easiest repairs (unscrew and swap); the laptop — the whole computer that travels in a bag; the tablet — a light slab with a big comfortable screen for reading and watching; the phone — the always computer, always with you, camera included.",
      ],
    },
    {
      ref: "B2",
      answer: [
        "An embedded computer is a small computer hidden inside another machine, doing one fixed job set by its maker — you choose among its programs but cannot install new ones.",
        "Any two honest examples: a washing machine's controller, a microwave's timer and power manager, a lift's floor-and-door manager, a car's engine computer, a card reader, a traffic light controller.",
      ],
    },
    {
      ref: "B3",
      answer: [
        "The cloud is storage and services on other people's servers, reached through the internet — a rented storeroom across town.",
        "The sentence's working parts: your files physically live on the service company's machines in buildings (servers in data centres); you reach them along the network road from any of your machines; and the arrangement's honest costs are the road itself (no network, no files) and the trust you place in the keeper.",
      ],
    },
    {
      ref: "I1",
      answer: [
        "The journalist: a laptop. Work — writing is heavy keyboard work wanting a real keyboard and a full screen; distance — monthly travel means the machine must fold into a bag; hands — professional typing wants keys, not glass. The laptop is the middle shape that covers both halves of the journalist's life.",
        "The child: a tablet. Work — films and learning games are watching and touching, not typing; distance — none, it stays home; hands — a child's hands meet touch naturally (and the parent's controls live in the settings). A cheap, sturdy slab serves exactly this life, and the household's heavy machine stays free.",
        "Full credit names the three questions per person and lets them — not brand or price — make the choice.",
      ],
    },
    {
      ref: "I2",
      answer: [
        "A server has no screen of its own because its users are elsewhere: its input arrives as network requests from thousands of other machines, and its output travels back along the same road to appear on their screens.",
        "In stage language: the server's input stage is the network port instead of a keyboard; its output stage is the network port instead of a monitor. The screen a server 'uses' is the user's screen, hundreds of kilometres away — so a built-in one would sit permanently idle, a wasted part on a machine built for relentless service.",
      ],
    },
    {
      ref: "I3",
      answer: [
        "The stage is storage at a distance (cloud storage — the files live on the service's servers, not in the phone); the limit is the road — the network connection. At home, the wireless road is fast, so the trip from the rented storeroom to the phone is quick; in the countryside, the mobile road is slower or more congested, so the same trip takes longer.",
        "The remedy is Chapter 4's, unchanged: keep what you need often on the device (the local storeroom), and fetch from the cloud when the road is good — or accept a wait when it is not. The photos are safe in both cases; only the speed of fetching changes.",
      ],
    },
    {
      ref: "C1",
      answer: [
        "A workable arrangement: one server (or the school's existing one) holding the shared documents and administration files; a handful of desktops in the classroom — say six to ten — for research and document work; and the school's existing phones and any tablets joining for light browsing. The server is the shared storeroom every machine can reach; the desktops are the sturdy, cheap-to-repair workstations; nothing needs to belong to one learner.",
        "The defence against thirty laptops: the work is mostly not simultaneous — thirty learners share the room in timetable waves, so six to ten machines serve the same lessons; laptops carry a miniaturisation premium that buys portability a fixed classroom never uses; and thirty batteries and hinges are thirty future repairs where a desktop's parts unscrew and swap.",
        "The deeper point the answer should show: shape follows work. Documents and administration want one reliable server; classroom research wants several sturdy desks; only the child who genuinely types daily wants a personal keyboard — and that need, if real, can be met for a few learners, not all thirty. (Schools that have run one-device-per-learner schemes report exactly this: the devices gather dust when the work does not match the shape.)",
      ],
    },
    {
      ref: "C2",
      answer: [
        "A model four-sentence counter-argument: The phone is a full computer — the same four stages in a pocket slab — so it is not a lesser machine, and for calls, photos and maps nothing else comes close (work, distance). But long writing and complex documents want a real keyboard and a screen that does not strain the eyes for hours, and that is the laptop's shape, not the phone's (work, hands). Selling the laptop also empties the household's one big storeroom and bench, leaving every heavy task — the tax forms, the essay, the backup of family photos — to fight for the smallest screen in the house (bench, storeroom). The question is not which shape wins; it is which shape fits which work — and by that rule the two are teammates, not rivals.",
        "Any four sentences using three or more module terms and ending in the shoe principle (shapes are siblings, not rivals) earns full credit. The argument succeeds by praising the phone honestly — never by denying what it does.",
      ],
    },
    {
      ref: "C3",
      answer: [
        "A complete paragraph touches all five chapters. A model: A computer is a fast, literal machine that takes information in, works on it, gives results out, and remembers — built from hardware I can touch and software I cannot, kept in order by an operating system that manages the memory, the files, the devices and the programs. We use them for speed, memory, tirelessness and connection, but only as partners: people keep the what and why, machines the how-fast and how-many. Inside, everything is switches — on and off, ones and zeroes — and the processor's whole life is fetching, decoding and executing tiny instructions, billions of laps per second. Information is counted in bytes up a ladder of thousands to gigabytes, and a machine feels slow for honest reasons: a crowded bench, a full storeroom, or a slow road. Computers come in every shape — desktop, laptop, tablet, phone, the hidden ones inside machines, the servers behind the cloud, and the supercomputers behind the weather — and every shape runs the same four stages. From the next module I want the practical crafts: to organise the storeroom with files and folders, and to make this machine truly mine.",
        "Marking guide (for your own honest use): one sentence per chapter, minimum; all of the terms stages, partnership, ladder or bytes, shapes present; an ending that names a next step in your own words. If your paragraph passes, Module 1 is complete in you — keep it, and compare it with the version you will write after the final module of this course.",
      ],
    },
  ],
};
