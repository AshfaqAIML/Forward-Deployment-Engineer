// Course 1 (lit1) — Module 5 Chapter 1 content, part A.
// Chapter: "What Is the Internet?" (Module 5 — Understanding the Internet). Chapter 1 of 8 —
// the module opens: the roads under every page, message, and cloud copy.
// Arithmetic in scripts/lit1_m5_math_check.py (page cut 3000/100=30).
// Source of truth: scripts/curriculum_data/school_a_lit1_syllabus.js —
// Module 2 "Going online", Lesson 10 "How the internet works: a letter
// that finds its way".

module.exports = {

  meta: {
    course: "Computer Literacy and Digital Fundamentals",
    courseId: "Course 1 of 10 · School A — Mathematics and Digital Foundations",
    moduleNo: 5,
    module: "Module 5 — Understanding the Internet",
    chapter: "What Is the Internet?",
    coverTitle: "What Is the Internet?",
    coverMeta: [
      "Module 5 — Understanding the Internet · Chapter 1 of 8",
      "Learner: absolute beginner — very easy English throughout",
      "Builds on: Modules 1-4 — the machine, its parts, its software, and its files",
      "Date: 2 December 2026 · Version 1.0 · Content authoring phase",
    ],
    headerLine: "Course 1 · Computer Literacy and Digital Fundamentals — Module 5, Chapter 1: What is the internet? · FDE Academy",
    intro: {
      para: "Three modules have mapped the machine on your desk. Module 1 built the model — a fast, literal clerk with a desk for working and a cabinet for keeping. Module 2 opened the case and named the parts, from the worker to the keeper to the wall of ports. Module 3 taught the software half — the household that manages, the guests that serve, and the life-cycle you now run by hand. One thing, though, has stayed off the map: the machine's connection to everything else. The moment a cable or a radio joins your household to the world's households, the machine stops being a single desk in a single room and becomes a door in a town of doors. This module is about that town. Its first chapter builds the only model you need: the internet as computers passing letters to each other until a letter finds its way.",
      para: "The model matters because the internet is the one part of computing that beginners are told daily and taught never. Everybody 'knows' the cloud is magic and a slow page is a broken machine, and almost nobody can say what actually happens when a website opens — although the honest answer is short enough to learn in one sitting, and it explains pages, messages, video calls, and the cloud before any of them arrive. So this chapter does the unglamorous thing first: it draws the roads. Your machine is a house with an address; the shops you visit are computers whose job is handing out pages; the letters are cut into numbered pieces that each find their way through sorting offices; and nobody owns the whole thing — which is exactly why the trust chapters that follow matter.",
      para2: "The chapter keeps the course's oldest promises while it works. The machine is still fast and literal — the roads obey addresses exactly, which is why a lookalike address is dangerous and why Chapter 4 will teach you to read one part by part. The household is still the frame — Module 3 Chapter 4's back rooms are these shops, and the browser is simply the family's best-travelled guest, met properly in Chapter 3. And the arithmetic habit holds — the page's journey is counted in pieces, with the division done honestly and labelled as the illustration it is.",
      para3: "Three lessons carry the chapter. Lesson 1 draws the town: what the internet is, how machines find each other through addresses and the internet's address book, what an agreed language is, and why no single owner is a fact to think with. Lesson 2 walks one page's journey — the request out, the answer back in numbered pieces, the assembly at your window — and harvests the two diagnoses every beginner needs: why pages half-load, and where slowness can honestly live. Lesson 3 widens the lens — one medium, many services; your side of the driveway; and the module's own map, from the window (Chapter 3's) to the vault (Chapter 8's).",
    },
    termsIntro: "Every new word from this chapter, in one place, defined in easy English. The roads, the letters, the sorting offices, the shops, and the address book are the working vocabulary of the whole module — Chapters 2-5 assume them on every page, and the safety module that follows stands on Chapter 4's use of them.",
    workedIntro: "The worked examples run the model until it is boring, which is the goal: one page's journey narrated end to end; the half-loaded page diagnosed calmly; and the 'everything is slow' evening taken apart link by link until the right link is found.",
  },

  objectives: [
    "Say what the internet is in one honest sentence — many separate computers, connected by cables and radios, agreeing to one shared language — and keep the roads-and-shops picture ready for use.",
    "Explain how machines find each other: every connected machine has a number-address, people use friendly names, and the internet's address book translates one into the other.",
    "Describe the agreed language (protocols) as the post-office rules both sides follow, and name the web and email as two services riding the same roads.",
    "Tell the request-answer story of one page: your machine (the customer) asks, a server (the shop) answers, the page travels as numbered pieces, and your window assembles them in order.",
    "Diagnose a half-loaded page honestly — the pieces are still travelling, not a broken machine — and refresh once, patiently, before testing anything else.",
    "Run the isolation test that splits 'machine or road?': another page, another device, the box's lights — four places slowness can live, checked in cost order.",
    "State the no-single-owner fact plainly — many keepers, many shops, one paid driveway — and say what it means for trust, which Chapter 4 begins to teach.",
  ],

  familiar: {
    paras: [
      "Picture a postal town, because the internet is one. Every building has an address, and the post office can carry a letter to any of them. Some buildings are houses — the town's families, writing to each other. Some are shops — buildings whose whole job is answering requests: you send a letter asking for the catalogue, and the shop sends it back. Between every building run roads, and on the roads stand sorting offices — plain buildings that never read a letter's contents, only its address, and pass each letter one building closer to home. Nobody owns the whole town. The roads are kept by many road-keepers, the shops by many shopkeepers, and each family pays one company to connect its own driveway to the nearest road.",
      "Now make the letters honest. A catalogue is a thick thing, so the shop does not send it as one parcel; it tears the catalogue into numbered pages, posts each page separately, and the pages take different roads — one over the bridge, one through the market, one around the hill — because a road's traffic is nobody's to predict. At your door the numbered pages arrive out of order, and your family lays them out by number until the catalogue is whole. If page 87 is late, you have a catalogue with a gap: nearly readable, obviously unfinished, and completed the moment the late page arrives. Nothing is broken. The post is simply not finished.",
      "And one honest likeness before the town becomes the internet: the town has no mayor who can read every letter, and no single ledger of every shop. The trust you extend in such a town is never 'the town is trustworthy'; it is 'this shop, reached by this address, looks trustworthy — and I read the address before I walked in.' That habit — reading before believing — is exactly the skill Chapter 4 teaches, and it is the calm foundation of the safety module that follows.",
    ],
    transition: "We begin where the town begins: with the buildings, the roads, and the one language every letter obeys.",
  },

  lessons: [
    {
      no: 1,
      title: "Lesson 1 — A world of connected computers",
      paras: [
        "The word 'internet' gets used for everything — the phone, the weather app, the video that stalls, the cloud that keeps the family's photographs — and the pile-up hides a simple truth. The internet is one thing, and it is not any of those apps: it is the worldwide network of connected computers, the roads themselves. Everything else — every page, message, call, and cloud copy — is traffic on those roads. This lesson builds the town properly: what is connected, how anything finds anything, what the letters obey, and who (the honest answer: nobody) owns it all.",
      ],
      concepts: [
        {
          term: "The internet, in one honest sentence",
          what: "The internet is many separate computers, connected by cables and radios, agreeing to speak one shared language. That is the whole definition, and every word is doing work. Separate: your machine is its own complete machine, exactly as Module 3 drew it — household, guests, keeper, front desk — whether or not it is connected. Connected: cables under streets and seas, and radios between rooms and towers, join the separate machines into one web. Agreeing: the connection would be noise without shared rules for what a letter looks like. And computers, plural: there is no centre — the internet is the connection of millions of complete machines, not a thing stored in one place.",
          why: "The beginner's private picture of the internet is usually a mist ('it's just... out there') or a giant machine ('it lives somewhere, in a big building'). Both pictures fail at the first honest question. Where does a web page 'come from'? The mist cannot answer; the giant machine answers wrongly. The roads-and-shops picture answers everything that follows: a page comes from a shop's computer, travels the roads as letters, and appears at your window — and a message, a call, and a cloud copy are the same story with different cargo. One true model, learned once, carried through eight chapters and the modules that follow.",
          how: "Hold the town picture against any real moment. Your household is a building with an address. The website you visit is a shop — a computer whose job is handing out pages (the next concept's servers). The cable or wifi that joins your machine to the wider world is your driveway. The wider roads are kept by many keepers, and the sorting offices between you and the shop read only addresses. When a family member says 'the internet is down', the town picture makes the question precise: which stretch of road, which shop, or whose driveway? Four suspects, one picture — and the diagnosis habit of Lesson 2 and Lesson 3.",
          where: "Every connected minute of the day: the morning's weather page, the midday's message, the evening's video call, the night's cloud backup — all of it traffic on one set of roads.",
          connects: "Module 2 Chapter 6's cables and radios were the driveway and its plugs; this chapter extends them to the whole town. Module 3 Chapter 4's back rooms — the invisible households serving pages — are the town's shops, and Lesson 2 names them properly as servers. And the model is the module's foundation: Chapters 2-5 each teach one thing the roads carry.",
        },
        {
          term: "Addresses and the internet's address book",
          what: "Every connected machine has a number-address — a strict, exact identifier, like every building in the town having a street address the post office can read. People, though, do not remember numbers; people remember names. So the internet keeps a global address book: you type a friendly name (a domain name, such as example.com), your household quietly asks the address book 'where is example.com?', the book answers with the number, and your letter is addressed and sent. The name is for humans; the number is for the roads; the translation happens every single time, invisibly, in a fraction of a second.",
          why: "Two honest reasons this matters. First, the diagnosis: 'server not found' almost always means the address book could not translate the name you typed — the name was mistyped, the shop has moved, or the book itself could not be reached — and knowing that turns a scary message into a checkable list (did I spell it right? is the shop gone?). Second, the danger that Chapter 4 harvests: the address book translates whatever name you type, including names one letter away from the one you meant. paypa1.com is not paypal.com, and the book will happily find a shop at either. The roads obey addresses exactly — the literal clerk at town scale — which is why reading an address before trusting it is a skill, taught in Chapter 4, not a reflex anyone is born with.",
          how: "Follow one lookup. You type a name into the browser's address bar. Your household (quietly, in milliseconds) asks the address book for the number behind that name. The book answers. Your machine writes the request letter, addresses it with the number, and sends it down the driveway. You never see the number, and you never need to — but you now know it is there, doing the work, and you know what 'not found' honestly means: the translation failed, before any letter even left. (The full address — the kind you can read part by part, scheme to path — is Chapter 4's whole lesson; this lesson only needs the name-to-number translation.)",
          where: "Every page load, every message sent, every video started — each begins with a lookup you never see.",
          connects: "Chapter 4 reads whole addresses part by part and teaches the lookalike-domain tells (the digit standing in for a letter, the extra hyphen); this concept is its groundwork. The literal-clerk frame from Module 1 is the deep reason the address must be read: the roads go exactly where the address says, never where you meant.",
        },
        {
          term: "The agreed language",
          what: "Computers on the roads speak to strangers constantly — your machine and a shop it has never met exchange letters millions of times a day — so the letters must obey rules both sides agreed in advance. These agreed rule-sets are called protocols, and each is a post-office convention: how a letter is addressed, how big a piece may be, what counts as a request, what a reply must look like, what to do when a piece is lost. The web's pages ride one protocol (the one whose names begin with http and https — the envelope type Chapter 4 reads closely); email rides another; both ride the same underlying roads.",
          why: "Without the agreement, connection is noise: your machine could shout bytes at a shop all day and the shop would hear nothing it could act on. The agreement is why a phone, a laptop, and a television — three different machines from three different makers, all in one family — can each ask the same shop for the same page and each understand the answer. Nobody negotiates this per conversation; the rules were agreed long ago, written down, and built into every machine made since. It is the quietest and most load-bearing agreement in computing, and the beginner who knows it exists stops asking why 'it just works' — it works because everyone followed the same post-office rules.",
          how: "You never see the protocols working, and this course never asks you to configure one. What you should be able to do is place them in the model: the address says where; the protocol says how — the envelope's shape, the piece sizes, the politeness rules (ask, wait, retry once, report). The web's envelope type is written at the front of every web address (the letters before the colon — Chapter 4's first reading), and its two honest meanings — a private line versus an honest shop — are the single most useful distinction in the whole module.",
          where: "Every conversation between machines, everywhere, always — the roads carry nothing else.",
          connects: "Chapter 4's https reading (the padlock means a private line, not an honest shop) is this concept's payoff; Chapter 7's email rides its own protocol on the same roads; and the literal clerk is here again — the machines follow the agreed rules exactly, which is why the rules could be trusted for fifty years and why a rule-breaking letter stands out to the guard software of the safety module.",
        },
        {
          term: "No single owner — and why that is a fact to think with",
          what: "Nobody owns the internet. Not one company, not one government, not one place. The roads are kept by many keepers — telephone companies, cable companies, universities, governments, each maintaining its own stretch under agreements with the others. The shops are run by millions of separate shopkeepers. Your family pays one company — the internet service provider, the ISP — to connect your driveway to the nearest public road. The whole thing holds together not by ownership but by agreement: everyone keeps their stretch and speaks the shared language, and the town works.",
          why: "This fact answers the beginner's deepest unasked question — 'where IS the internet?' — with the only honest answer: everywhere and nowhere; it is the agreements, not a place. It also explains two things the news shows monthly. When 'the internet is down', one stretch of road or one shop has failed — the town keeps working, and your street's problem usually has a street-sized cause (the driveway, the box, the local keeper). And when a government or a company is blamed for 'shutting down the internet', the honest scale is smaller than the headline: what can be switched off is a stretch — a country's gateways, a company's shop — never the whole town. One fact, learned calmly, and half of the scary headlines read themselves correctly.",
          how: "Think with the fact in two directions. For diagnosis: your connection has exactly one part you pay for and control (the driveway and the box), one part your ISP keeps (the local roads), and many parts nobody in your town controls (the far roads, the shops) — so the isolation test of Lesson 3 checks them in that order, cheapest first. For trust: no owner means no gatekeeper — nobody has approved the shop you are about to visit, checked its scales, or vouched for its address. The trust must come from you, by skills, and Chapter 4 teaches exactly those: reading the address, judging the page, checking a second source. The absence of a gatekeeper is not a flaw to fear; it is the reason the skills exist.",
          where: "Every outage story, every 'who runs the internet?' question, every privacy and trust conversation in Chapters 3-5.",
          connects: "The module's spine: this fact is why Chapter 4's checklist exists (no gatekeeper, so you are the checker), why Chapter 8's cloud keeps its honest tone (the vault is a shop, and shops are somebody else's computer), and why the safety module's warning-sign checklist is a professional habit rather than paranoia. M3's official-channels discipline translates directly: with no central approval, the official door is the one you choose deliberately, by address.",
        },
      ],
      figure: {
        file: "lit1_m5_ch1_fig1_town.png",
        caption: "Figure 5.1 — The internet, drawn: many separate computers joined by roads, sorting offices passing numbered letters, shops answering requests — and nobody owning the whole.",
        reading: [
          "Reading the picture: every box is a complete computer — the houses (families' machines), the shops (servers, drawn in orange because their job is answering), the sorting offices (routers that read only addresses). The roads are the cables and radios; the numbered pieces crossing them are one page, cut into letters, each finding its own way. The picture's bottom line is the chapter's fact to think with: nobody owns all of it — many keepers, one shared language, and your family's paid driveway connecting the house to the nearest road.",
          "Read the pieces' paths, not just their presence: the three numbered pieces in the picture take visibly different routes to the same shop, because a road's traffic is nobody's to predict — and the numbers, not the routes, put them back in order. That is Lesson 2's packet idea drawn before it is named.",
          "Use the picture as this module's map-cover: every later chapter sits somewhere on it. Chapter 2 rides the web's pages; Chapter 3 lives in the window of your house; Chapter 4 reads the address on the envelope; Chapter 5 asks the town's index; Chapter 6 moves the parcels; Chapter 7 carries letters between houses; Chapter 8 keeps a vault in a shop. When any later page confuses you, come back to this drawing and find the chapter's place in the town.",
        ],
      },
      exercise: {
        title: "Exercise — The town, in your own words",
        task: "Without the book, say what the internet is in one honest sentence, then draw or list the town's five parts — house, shop, road, sorting office, driveway — and name the real thing each one stands for. Finish with the ownership question answered plainly: who owns the roads, who owns the shops, and what does your family pay for?",
        hint: "Many separate computers, connected, one shared language. The houses are machines like yours; the shops are servers; the roads are cables and radios; the sorting offices are routers; the driveway is your ISP's connection and the box in the hall. The last part of the task has three answers — none of them is 'one company owns it all'.",
        solution: [
          "The sentence: the internet is many separate computers, connected by cables and radios, agreeing to speak one shared language — and everything you do online is letters travelling those roads between them.",
          "The five parts, matched: a house is any complete machine like yours (household, guests, keeper — Module 3's whole frame still applies); a shop is a server, a computer whose job is handing out pages or files when asked; a road is the cables under streets and seas and the radios between rooms and towers; a sorting office is a router, a machine that reads only a letter's address and passes it one stretch closer; a driveway is your own connection — the cable or radio link your ISP installed, and the box in the hall that runs the house's little network.",
          "The ownership answer: nobody owns the whole internet; the roads are kept by many keepers under agreements, the shops are run by millions of separate shopkeepers, and what your family pays for is the driveway — one company (the ISP) connecting your house to the nearest public road. The town works by agreement, not by ownership.",
        ],
      },
    },
  ],

};
